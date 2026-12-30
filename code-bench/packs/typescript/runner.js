// Runs a learner's program and checks it. Shared word for word by the JavaScript and TypeScript packs:
// edit it in packs/javascript/engine and copy it to packs/typescript/engine.
// Needs acorn. Works in a Web Worker and in Node.
(function (root) {
'use strict';
const acorn = root.acorn || require('./acorn.js');
const MAX_OUT = 30000, MAX_EVENTS = 12000, FILE = 'main.js';
const realTimeout = root.setTimeout.bind(root), realRandom = Math.random;

class NeedInput extends Error {}
class StopRun extends Error {}
// A list that grows for ever fills the memory long before the time limit, and an iPad closes a page that does that.
const push = Array.prototype.push;
Object.defineProperty(Array.prototype, 'push', {configurable: true, writable: true, enumerable: false, value: function (...items) {
  if (this.length > 3e6) throw new StopRun('This list grew past 3 million things, so I stopped it. Is there a loop that never ends?');
  return push.apply(this, items);
}});
class CheckFail extends Error {}
class RobotCrash extends Error {}

let NOW = null;                       // the active Run
let compile = src => ({js: src});     // TypeScript swaps this for its own
let host = {emit() {}, need() {}};

// Runs a script and hands back what it left in kit$made. The program has to come from a real address:
// Safari gives no line numbers for code run through eval.
let load = root.importScripts && root.Blob
  ? ((get, Blob, make, drop) => js => {
    const url = make(new Blob([js], {type: 'text/javascript'}));
    try { get(url); } finally { drop(url); }
  })(root.importScripts.bind(root), root.Blob, root.URL.createObjectURL.bind(root.URL), root.URL.revokeObjectURL.bind(root.URL))
  : typeof require === 'function' ? js => require('vm').runInThisContext(js, {filename: FILE}) : js => (0, eval)(js + '\n//# sourceURL=' + FILE);
const IN_PROGRAM = /(?:main\.js|prog\.js|blob:[^\s)]*\/[0-9a-f-]+):(\d+)(?::\d+)?/;

// ---------------------------------------------------------------- a clean start for every run

// Programs share one worker, so put back anything the last one changed on built-in things.
const BUILT_IN = ('Object Function Array Number parseFloat parseInt Infinity NaN undefined Boolean String Symbol Date Promise RegExp Error AggregateError EvalError RangeError '
  + 'ReferenceError SyntaxError TypeError URIError JSON Math Intl ArrayBuffer Atomics Uint8Array Int8Array Uint16Array Int16Array Uint32Array Int32Array Float32Array Float64Array '
  + 'Uint8ClampedArray BigUint64Array BigInt64Array DataView Map BigInt Set WeakMap WeakSet WeakRef FinalizationRegistry Iterator Proxy Reflect decodeURI decodeURIComponent encodeURI '
  + 'encodeURIComponent escape unescape eval isFinite isNaN globalThis').split(' ');
let clean = null;
const facts = o => new Map(Reflect.ownKeys(o).map(k => [k, Object.getOwnPropertyDescriptor(o, k)]));
function remember() {
  const things = new Set([root]);
  for (const n of BUILT_IN) { const v = root[n]; if (v && /object|function/.test(typeof v)) { things.add(v); if (v.prototype && typeof v.prototype === 'object') things.add(v.prototype); } }
  things.add(Function.prototype); things.add(Object.getPrototypeOf([][Symbol.iterator]()));
  clean = [...things].map(o => [o, facts(o)]);
}
function tidy() {
  if (!clean) return remember();
  for (const [o, was] of clean) {
    for (const k of Reflect.ownKeys(o)) if (!was.has(k)) try { delete o[k]; } catch (e) {}
    for (const [k, d] of was) {
      const x = Object.getOwnPropertyDescriptor(o, k);
      if (!x || x.get !== d.get || x.set !== d.set || !Object.is(x.value, d.value)) try { Object.defineProperty(o, k, d); } catch (e) {}
    }
  }
}
// In a worker, `name`, `close` and many more already exist. Take them away, or a forgotten let goes unnoticed.
function hideWorkerNames(keep) {
  keep = new Set([...BUILT_IN, ...keep]);
  for (let o = root; o && o !== Object.prototype; o = Object.getPrototypeOf(o))
    for (const k of Object.getOwnPropertyNames(o)) if (!keep.has(k) && k !== 'constructor') try { delete o[k]; } catch (e) {}
}

// ---------------------------------------------------------------- showing values

function show(v, depth = 0, seen = []) {
  if (typeof v === 'string') return depth ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return v + 'n';
  if (typeof v === 'symbol') return v.toString();
  if (typeof v === 'function') return /^class\b/.test(Function.prototype.toString.call(v)) ? `[class ${v.name}]` : `[Function ${v.name || 'without a name'}]`;
  if (v === null || typeof v !== 'object') return String(v);
  if (seen.includes(v)) return '[Circular]';
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
  if (v instanceof RegExp) return String(v);
  const s = [...seen, v], go = x => show(x, depth + 1, s), name = v.constructor && v.constructor.name;
  if (depth > 4) return Array.isArray(v) ? '[...]' : '{...}';
  if (Array.isArray(v)) return '[' + Array.from(v, go).join(', ') + ']';
  if (v instanceof Map) return `Map(${v.size}) {${[...v].map(([a, b]) => go(a) + ' => ' + go(b)).join(', ')}}`;
  if (v instanceof Set) return `Set(${v.size}) {${[...v].map(go).join(', ')}}`;
  if (v instanceof Promise) return 'Promise {}';
  const body = '{' + Object.keys(v).map(k => (/^[\w$]+$/.test(k) ? k : JSON.stringify(k)) + ': ' + go(v[k])).join(', ') + '}';
  return name && name !== 'Object' ? name + ' ' + body : body;
}

// ---------------------------------------------------------------- one run

class Run {
  constructor({inputs = [], world = null, live = false, seed = null} = {}) {
    Object.assign(this, {inputs, live, seed, used: 0, chunks: [], times: [], size: 0, pending: '', last: 0, waiting: false, events: [],
      pens: 0, segs: 0, first: null, end: [0, 0], error: null, timers: [], clock: 0, timerId: 0, scope: null, js: ''});
    this.world = world ? new World(world) : null;
  }
  write(s) {
    if (this.waiting) throw new NeedInput();
    this.times.push([this.clock, s]);
    this.size += s.length; this.chunks.push(s);
    if (this.live) {
      this.pending += s;
      if (this.used >= this.inputs.length && (this.chunks.length < 60 || Date.now() - this.last > 50)) this.push();
    }
    if (this.size > MAX_OUT) throw new StopRun("That's a huge amount of printing, so I stopped it. Is there a loop that never ends?");
  }
  push() { if (this.live && this.pending) { host.emit(this.pending); this.pending = ''; this.last = Date.now(); } }
  event(...e) {
    if (this.waiting) throw new NeedInput();
    this.events.push(e);
    if (this.events.length > MAX_EVENTS) throw new StopRun("That's a lot of moves, so I stopped it. Is there a loop that never ends?");
  }
  get out() { return this.chunks.join(''); }
  get lines() { const l = this.out.split('\n').map(x => x.trimEnd()); while (l.length && !l[l.length - 1]) l.pop(); return l; }
  get closed() { return !!this.first && Math.hypot(this.first[0] - this.end[0], this.first[1] - this.end[1]) < 0.5; }
}

const consoleFor = r => {
  const log = (...a) => r.write(a.map(x => show(x)).join(' ') + '\n');
  return {log, info: log, warn: log, error: log, debug: log, table: log, clear() {}};
};

const promptFor = r => (message = '') => {
  r.write(show(message));
  if (r.used < r.inputs.length) { const v = r.inputs[r.used++]; r.write(v + '\n'); return v; }
  r.waiting = true; r.push();
  if (r.live) host.need();
  throw new NeedInput();
};

function timersFor(r) {
  const add = (f, ms, every, args) => {
    if (typeof f !== 'function') throw new TypeError('A timer needs a function to call later. Leave off the ( ) after its name.');
    ms = Math.max(0, +ms || 0);
    r.timers.push({id: ++r.timerId, at: r.clock + ms, every: every ? Math.max(1, ms) : 0, f, args});
    return r.timerId;
  };
  const clear = id => { r.timers = r.timers.filter(t => t.id !== id); };
  return {setTimeout: (f, ms, ...a) => add(f, ms, false, a), setInterval: (f, ms, ...a) => add(f, ms, true, a), clearTimeout: clear, clearInterval: clear};
}

// ---------------------------------------------------------------- robot

const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], NAMES = ['east', 'south', 'west', 'north'], COLOURS = {r: 'red', b: 'blue', g: 'green'};
const PLAIN = '############\n#..........#\n#..........#\n#..........#\n#>.........#\n#..........#\n############';

class World {
  constructor(text) {
    const rows = text.replace(/^\n+|\n+$/g, '').split('\n'), w = Math.max(...rows.map(l => l.length));
    this.grid = rows.map(l => [...l.padEnd(w, '#')]);
    this.bolts = new Set(); this.goal = null; this.tiles = {}; this.x = this.y = this.d = this.moves = this.actions = 0;
    this.grid.forEach((row, y) => row.forEach((c, x) => {
      const at = x + ',' + y;
      if ('>v<^'.includes(c)) { this.x = x; this.y = y; this.d = '>v<^'.indexOf(c); }
      else if (c === '*') this.bolts.add(at);
      else if (c === 'G') this.goal = at;
      else if (COLOURS[c]) this.tiles[at] = COLOURS[c];
    }));
    this.start = this.here;
  }
  get here() { return this.x + ',' + this.y; }
  get atGoal() { return this.here === this.goal; }
  get atStart() { return this.here === this.start; }
  get boltsLeft() { return this.bolts.size; }
  get colour() { return this.tiles[this.here] || 'none'; }
  get facing() { return NAMES[this.d]; }
  wall(x, y) { return !this.grid[y] || (this.grid[y][x] || '#') === '#'; }
  ahead() { const [dx, dy] = DIRS[this.d]; let n = 0, x = this.x + dx, y = this.y + dy; while (!this.wall(x, y)) { n++; x += dx; y += dy; } return n; }
}

function robotFor(r) {
  const bot = () => {
    if (r.waiting) throw new NeedInput();
    if (!r.world) { r.world = new World(PLAIN); r.event('map', PLAIN); }
    if (++r.world.actions > 4000) throw new StopRun("The robot's battery ran out after 4000 actions. Is there a loop that never ends?");
    return r.world;
  };
  const go = (w, n, sign, name) => {
    if (!Number.isInteger(n)) throw new TypeError(`robot.${name} needs a whole number, not ${show(n, 1)}`);
    const [dx, dy] = DIRS[w.d];
    for (let i = 0; i < n; i++) {
      const x = w.x + dx * sign, y = w.y + dy * sign;
      if (w.wall(x, y)) { r.event('crash'); throw new RobotCrash('The robot bumped into a wall.'); }
      w.x = x; w.y = y; w.moves++; r.event('go', x, y);
    }
  };
  const robot = {
    forward(squares = 1) {
      const w = bot();
      if (squares < 0) throw new RangeError("robot.forward can't go backwards. Turn round first, or use robot.back()");
      go(w, squares, 1, 'forward');
    },
    back(squares = 1) { go(bot(), squares, -1, 'back'); },
    left() { const w = bot(); w.d = (w.d + 3) % 4; r.event('turn', -1); },
    right() { const w = bot(); w.d = (w.d + 1) % 4; r.event('turn', 1); },
    distance() { const n = bot().ahead(); r.event('look', n); return n; },
    colour() { return bot().colour; },
    atGoal() { return bot().atGoal; },
    onBolt() { const w = bot(); return w.bolts.has(w.here); },
    pickUp() {
      const w = bot();
      if (!w.bolts.delete(w.here)) throw new RobotCrash("There's no bolt here to pick up.");
      r.event('pick', w.x, w.y);
    },
    say(...words) { bot(); r.event('say', words.map(x => show(x)).join(' ').slice(0, 60)); },
  };
  // Names carried over from the Python lessons work too.
  return Object.assign(robot, {color: robot.colour, turnLeft: robot.left, turnRight: robot.right, at_goal: robot.atGoal, on_bolt: robot.onBolt, pick_up: robot.pickUp});
}

// ---------------------------------------------------------------- turtle

function turtleFor(r) {
  const rad = a => a * Math.PI / 180, mod = a => ((a % 360) + 360) % 360, css = c => String(c).replace(/ (?![^(]*\))/g, '');
  class Turtle {
    #x = 0; #y = 0; #h = 0; #down = true; #size = 2; #pen = 'black'; #fill = 'black'; #poly = null; #shown = true; #id;
    constructor() { this.#id = ++r.pens; this.#pos(); }
    #pos() { r.event('t', this.#id, this.#x, this.#y, this.#h, this.#shown, this.#pen); }
    #to(x, y) {
      if (![x, y].every(Number.isFinite)) throw new TypeError('The turtle needs numbers to move.');
      if (this.#down) {
        if (!r.first) r.first = [this.#x, this.#y];
        r.segs++; r.event('line', this.#x, this.#y, x, y, this.#pen, this.#size, this.#id, this.#h); r.end = [x, y];
      }
      this.#x = x; this.#y = y;
      if (!this.#down) this.#pos();
      if (this.#poly) this.#poly.push([x, y]);
    }
    forward(d) { this.#to(this.#x + d * Math.cos(rad(this.#h)), this.#y + d * Math.sin(rad(this.#h))); }
    back(d) { this.forward(-d); }
    left(a) { if (!Number.isFinite(a)) throw new TypeError('The turtle needs a number to turn by.'); this.#h = mod(this.#h + a); this.#pos(); }
    right(a) { this.left(-a); }
    goTo(x, y) { this.#to(x, y); }
    setHeading(a) { this.#h = mod(a); this.#pos(); }
    home() { this.goTo(0, 0); this.setHeading(0); }
    circle(radius) {
      const n = Math.max(8, Math.min(60, Math.trunc(10 + Math.sqrt(Math.abs(radius)) * 3))), a = 360 / n * (radius >= 0 ? 1 : -1), step = 2 * Math.abs(radius) * Math.sin(Math.PI / n);
      this.#h += a / 2;
      for (let i = 0; i < n; i++) { this.forward(step); this.#h += a; }
      this.#h = mod(this.#h - a / 2); this.#pos();
    }
    dot(size = this.#size * 2 + 4, colour = this.#pen) { r.event('dot', this.#x, this.#y, size, css(colour)); }
    stamp() { r.event('stamp', this.#x, this.#y, this.#h, this.#pen); }
    write(text, size = 14) { r.event('text', this.#x, this.#y, show(text), this.#pen, 'left', size); }
    penUp() { this.#down = false; }
    penDown() { this.#down = true; }
    penSize(n) { this.#size = n; }
    color(pen, fill = pen) { this.#pen = css(pen); this.#fill = css(fill); }
    colour(pen, fill = pen) { this.color(pen, fill); }
    beginFill() { this.#poly = [[this.#x, this.#y]]; }
    endFill() { if (this.#poly && this.#poly.length > 2) r.event('fill', this.#poly, this.#fill); this.#poly = null; }
    hide() { this.#shown = false; this.#pos(); }
    show() { this.#shown = true; this.#pos(); }
    background(c) { r.event('bg', css(c)); }
    get x() { return this.#x; }
    get y() { return this.#y; }
    get heading() { return this.#h; }
  }
  return Turtle;
}

// ---------------------------------------------------------------- running

function seeded(a) {
  return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const parse = js => acorn.parse(js, {ecmaVersion: 2022, sourceType: 'module', locations: true});

function walk(node, f) {
  if (!node || typeof node.type !== 'string') return;
  f(node);
  for (const k in node) {
    const v = node[k];
    if (Array.isArray(v)) v.forEach(x => walk(x, f)); else if (v && typeof v === 'object' && k !== 'loc') walk(v, f);
  }
}

// Two small changes to the learner's code, never moving a line:
// - catch blocks must not swallow our own "stop here" signals
// - Safari turns `return f()` into a jump, so a function that never stops calling itself would hang there
//   instead of giving an error. Passing the answer through kit$r makes it an ordinary call.
function prepare(js, tree) {
  const puts = [], wrap = n => { let c = false; walk(n, x => { if (/^(Call|TaggedTemplate)Expression$/.test(x.type)) c = true; }); const two = n.type === 'SequenceExpression'; if (c) puts.push([n.start, two ? 'kit$r((' : 'kit$r('], [n.end, two ? '))' : ')']); };
  walk(tree, n => {
    if (n.type === 'ReturnStatement' && n.argument) wrap(n.argument);
    if (n.type === 'ArrowFunctionExpression' && n.expression) wrap(n.body);
    if (n.type !== 'CatchClause') return;
    const at = n.body.start + 1;
    if (!n.param) puts.push([n.start + 5, '(kit$e)'], [at, 'kit$(kit$e);']);
    else if (n.param.type === 'Identifier') puts.push([at, `kit$(${n.param.name});`]);
  });
  puts.sort((a, b) => b[0] - a[0]);
  for (const [i, s] of puts) js = js.slice(0, i) + s + js.slice(i);
  return js;
}
const FUNCTION = /Function/;
function topAwait(node) {   // the line of an await that isn't inside a function
  if (!node || typeof node.type !== 'string' || FUNCTION.test(node.type)) return 0;
  if (node.type === 'AwaitExpression' || node.type === 'ForOfStatement' && node.await) return node.loc.start.line;
  for (const k in node) for (const v of k === 'loc' ? [] : [].concat(node[k])) if (v && typeof v === 'object') { const l = topAwait(v); if (l) return l; }
  return 0;
}
const usesAsync = tree => { let yes = false; walk(tree, n => { if (n.async || n.type === 'Identifier' && n.name === 'Promise') yes = true; }); return yes; };
const rethrow = e => { if (e instanceof NeedInput || e instanceof StopRun) throw e; };

// A generator, so the page can really wait for timers while checks skip straight through them.
function* execute(src, r, tail = '') {
  const before = NOW, random = Math.random;
  NOW = r;
  Math.random = r.seed == null ? realRandom : seeded(r.seed);
  try {
    const c = compile(tail ? src + '\n' + tail : src);
    r.map = c.map;
    if (c.error) { r.error = c.error; return r; }
    r.js = c.js;
    const tree = parse(c.js);
    const mod = tree.body.find(n => /^(Import|Export)/.test(n.type));
    if (mod) { r.error = {line: lineOf(r, mod.loc.start.line), raw: '', help: "This kit runs one file at a time, so there's no import or export. robot, Turtle and prompt are ready to use without it."}; return r; }
    const wait = topAwait(tree);
    if (wait) { r.error = {line: lineOf(r, wait), raw: '', help: 'await only works inside an async function.'}; return r; }
    const names = {console: consoleFor(r), prompt: promptFor(r), robot: robotFor(r), Turtle: turtleFor(r), ...timersFor(r),
      kit$: rethrow, kit$r: v => v, kit$scope: f => { r.scope = f; }};
    load(`globalThis.kit$made=function(${Object.keys(names).join(',')}){"use strict";return function(){kit$scope(kit$s=>eval(kit$s));${prepare(c.js, tree)}\n}}`);
    const make = root.kit$made; delete root.kit$made;
    make(...Object.values(names)).call(undefined);
    yield 0;
    // A mistake inside an async function is reported a moment after it happens, so leave time for that.
    const slow = r.live && usesAsync(tree);
    if (slow) yield 30;
    let n = 0;
    while (r.timers.length && !r.waiting && !r.error) {
      const t = r.timers.reduce((a, b) => b.at < a.at ? b : a), wait = t.at - r.clock;
      if (!r.live && ++n > 3000) throw new StopRun('A timer kept going and never stopped. Use clearInterval to end it.');
      r.clock = t.at;
      yield r.used >= r.inputs.length ? wait : 0;
      if (t.every) t.at += t.every; else r.timers = r.timers.filter(x => x !== t);
      t.f(...t.args);
      yield 0;
      if (slow && !r.timers.length) yield 30;
    }
  } catch (e) {
    if (!(e instanceof NeedInput)) r.error = r.error || explain(e, src, r);
  } finally {
    Math.random = random; r.push(); NOW = before;
  }
  return r;
}
function now(src, r, tail) { const g = execute(src, r, tail); let s; do s = g.next(); while (!s.done); return s.value; }
async function live(src, r, quiet) {
  const g = execute(src, r); let s;
  while (!(s = g.next()).done) { r.push(); await new Promise(f => realTimeout(f, quiet ? 0 : s.value)); }
  return s.value;
}

// ---------------------------------------------------------------- explaining errors

const lineOf = (r, n) => r.map ? r.map[n] || null : n;

function near(name, options) {
  const dist = (a, b) => {
    let p = Array.from({length: b.length + 1}, (_, i) => i), pp = p;
    for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) q[j] = Math.min(q[j], pp[j - 2] + 1); } pp = p; p = q; }
    return p[b.length];
  };
  let best = null, score = Math.max(1, Math.floor(name.length / 3)) + 0.5;
  for (const o of new Set(options)) { if (o === name) continue; const d = o.toLowerCase() === name.toLowerCase() ? 0.1 : dist(name, o); if (d < score) { best = o; score = d; } }
  return best;
}
const KNOWN = ['console', 'prompt', 'robot', 'Turtle', 'Math', 'Number', 'String', 'Array', 'Object', 'JSON', 'Map', 'Set', 'setTimeout', 'setInterval', 'clearInterval', 'clearTimeout', 'undefined'];
const PYTHON = {
  print: "That's Python. In JavaScript, use console.log().", input: "That's Python. In JavaScript, use prompt().",
  len: "That's Python. In JavaScript, put .length after the text or list.", str: "That's Python. In JavaScript, use String(), or a template with backticks.",
  int: "That's Python. In JavaScript, use Number().", float: "That's Python. In JavaScript, use Number().",
  range: "JavaScript has no range(). Use for (let i = 0; i < 5; i++).",
  True: 'JavaScript spells it true, with a small t.', False: 'JavaScript spells it false, with a small f.', None: 'JavaScript uses null or undefined instead of None.',
  random: 'JavaScript uses Math.random().', turtle: 'Here you make one with: const t = new Turtle();', self: 'JavaScript uses this instead of self.',
};
const declared = js => { const out = []; try { walk(parse(js), n => { if (n.type === 'VariableDeclarator' && n.id.name) out.push(n.id.name); if (/^(Function|Class)Declaration$/.test(n.type)) out.push(n.id.name); if (/Function/.test(n.type)) n.params.forEach(p => p.name && out.push(p.name)); }); } catch (e) {} return out; };

function syntaxHelp(text, msg, src, line) {
  // Look at the code only, not at what's inside quotes or notes.
  const t = text.trim().replace(/(["'`])(?:\\.|(?!\1).)*?\1/g, '$1$1').replace(/\/\/.*$/, '').trim();
  if (/^#(?!\w+\s*[=;(])/.test(t) || /\s#\s/.test(t)) return 'In JavaScript a comment starts with //, not #.';
  if (/^def\b/.test(t)) return "That's Python. In JavaScript, use function name() { }.";
  if (/^elif\b|\belif\b/.test(t)) return "That's Python. In JavaScript it's } else if ( ... ) {";
  if (/^(if|while|for|else|class|function)\b.*:$/.test(t)) return "JavaScript uses curly braces { } here, not a colon.";
  if (/^(if|while|for)\s+[^(\s]/.test(t)) return 'In JavaScript the condition goes in round brackets, like if (x > 5) {';
  if (/\b(and|or|not)\b/.test(t)) return 'JavaScript writes && for and, || for or, and ! for not.';
  if (/\bf["']/.test(t)) return "That's a Python f-string. In JavaScript, use backticks: `Hi ${name}`.";
  if (/already been declared/.test(msg)) return "This name was already made with let or const. To change it, leave out the let.";
  if (/Unterminated string/.test(msg)) return 'A piece of text is missing its closing quote.';
  if (/Unterminated template/.test(msg)) return 'A piece of text is missing its closing backtick.';
  if (/Unterminated comment/.test(msg)) return 'A comment that starts with /* needs */ at the end.';
  if (/await/.test(msg)) return 'await only works inside an async function.';
  if (/'return' outside/.test(msg)) return 'return only works inside a function. Check your { and }.';
  if (/Unsyntactic (break|continue)/.test(msg)) return 'break and continue only work inside a loop. Check your { and }.';
  if (/Assigning to rvalue/.test(msg)) return "One = stores a value. To compare two things, use ===.";
  if (line >= src.trimEnd().split('\n').length && (src.split('{').length > src.split('}').length || src.split('(').length > src.split(')').length)) return 'The program ended too soon. A { or ( was opened and never closed.';
  return "JavaScript can't read this line. Look for a missing bracket, quote, comma or curly brace, here or on the line above.";
}

const inClass = (js, line) => { let yes = false; try { walk(parse(js), n => { if (n.type === 'ClassBody' && n.loc.start.line <= line && line <= n.loc.end.line) yes = true; }); } catch (e) {} return yes; };

function explain(e, src, r) {
  if (e instanceof StopRun) return {line: null, raw: '', help: e.message};
  const js = r.js || src, stack = e && typeof e.stack === 'string' ? e.stack : '';
  if (e instanceof SyntaxError && e.loc) {
    // The parser stops at the first thing it can't read, which is often the start of the next line.
    let line = e.loc.line; const text = js.split('\n');
    const msg = e.message.replace(/ \(\d+:\d+\)$/, '');
    if (/^Unexpected token/.test(msg)) while (line > 1 && !(text[line - 1] || '').slice(0, line === e.loc.line ? e.loc.column + 1 : undefined).trim()) line--;
    return {line: lineOf(r, line), raw: 'SyntaxError: ' + msg, help: syntaxHelp(text[line - 1] || '', msg, js, line)};
  }
  const head = e instanceof Error ? `${e.name}: ${e.message}` : '', at = (head && stack.startsWith(head) ? stack.slice(head.length) : stack).match(IN_PROGRAM), line = at ? lineOf(r, +at[1]) : null;
  if (e instanceof RobotCrash) return {line, raw: '', help: e.message};
  if (!(e instanceof Error)) return {line, raw: 'Uncaught: ' + show(e), help: 'The program threw this and nothing caught it.'};
  const msg = String(e.message), raw = `${e.name}: ${msg}`; let help = 'Something went wrong here.';
  // Chrome and Safari word the same mistake differently, so look for both.
  if (/before initialization|uninitialized variable/.test(msg)) help = 'This name is used before the line that makes it. Move that line up.';
  else if (e instanceof ReferenceError) {
    const n = (msg.match(/^(\S+) is not defined/) || msg.match(/variable: (\S+)/) || [, 'that'])[1], s = PYTHON[n] ? null : near(n, [...declared(js), ...KNOWN]);
    help = PYTHON[n] || (/^[\w$]+$/.test(n) && js.includes('this.' + n) ? `Inside a class, write this.${n}` : s ? `JavaScript doesn't know the name ${n}. Did you mean ${s}?` : at && inClass(js, +at[1]) ? `JavaScript doesn't know the name ${n}. If it belongs to the object, write this.${n}` : `JavaScript doesn't know the name ${n}. If it's text, it needs quotes. If it's a variable, make it first with let or const.`);
  } else if (e instanceof RangeError && /call stack/i.test(msg)) help = 'A function kept calling itself and never stopped. It needs an if that ends it.';
  else if (e instanceof TypeError) {
    if (/constant variable|readonly property|read only/.test(msg)) help = "A const can't be given a new value. Use let if it needs to change.";
    else if (/not iterable|\(near '\.\.\.|Symbol\.iterator|[Ss]pread syntax/.test(msg)) help = "for...of and ... need a list or text. For an object, use Object.keys() or Object.entries().";
    else if (/\.length is not a function/.test(msg)) help = '.length has no brackets after it.';
    else if (/\.toFixed is not a function/.test(msg)) help = 'toFixed only works on a number, and this is text. Use Number() on it first.';
    else if (/not a function/.test(msg)) help = "There's no function with this name here. Check the spelling, or write it first.";
    else if (/without 'new'|without `new`|class constructor/.test(msg)) help = 'To make one from a class, put new in front.';
    else if (/of undefined|of null|undefined is not an object|null is not an object/.test(msg)) help = 'The thing before the dot or bracket is undefined or null, which means empty. Print it to see where it went missing.';
    else if (/robot\.|turtle|timer/.test(msg)) help = 'Look at what is in the round brackets.';
    else help = 'Something here is the wrong type for the job.';
  } else if (line && /throw/.test(src.split('\n')[line - 1] || '')) help = 'Your program threw this error and nothing caught it. Use try and catch to deal with it.';
  return {line, raw, help};
}

// ---------------------------------------------------------------- checking

const copy = v => Array.isArray(v) ? v.map(copy) : v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, copy(x)])) : v;
const same = (a, b) => {
  if (Object.is(a, b) || a === b) return true;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const k = Object.keys(a); return k.length === Object.keys(b).length && k.every(x => x in b && same(a[x], b[x]));
};

// The program with its notes taken out, so a check never trips over them.
function withoutNotes(src) {
  const c = compile(src); if (c.plain != null) return c.plain;
  const notes = []; let out = src;
  try { acorn.parse(src, {ecmaVersion: 2022, sourceType: 'module', onComment: (block, text, start, end) => notes.unshift([start, end])}); } catch (e) {}
  for (const [a, b] of notes) out = out.slice(0, a) + out.slice(a, b).replace(/[^\n]/g, '') + out.slice(b);
  return out;
}

function checkStep(full, r, check, world) {
  const src = withoutNotes(full);
  const tree = parse(r.js), kinds = new Set(), called = new Set();
  walk(tree, n => {
    kinds.add(n.type);
    if (n.type === 'CallExpression' || n.type === 'NewExpression') called.add(n.callee.name || n.callee.property && n.callee.property.name);
  });
  const need = (ok, message) => { if (!ok) throw new CheckFail(message); };
  const runSrc = (s, ...inputs) => now(s, new Run({inputs, world, seed: 7}));
  const run = (...inputs) => {
    const x = runSrc(src, ...inputs);
    need(!x.waiting, `I typed ${inputs.join(', ') || 'nothing'} and your program asked for more.`);
    if (x.error) x.chunks.push(`\n(crashed: ${x.error.raw || x.error.help})`);
    if (!x.lines.length) x.chunks.push('(nothing)');
    return x;
  };
  // Runs JavaScript that has already been through the compiler.
  const plain = (js, run) => { const was = compile; compile = js => ({js}); try { return now(js, run); } finally { compile = was; } };
  // The same program with other starting values: withValues({total: '170'}, ...inputs)
  const withValues = (values, ...inputs) => {
    const puts = Object.keys(values).map(name => {
      let at = null;
      const look = n => { if (!at && n.type === 'VariableDeclarator' && n.id.name === name && n.init) at = n.init; };
      tree.body.forEach(n => n.type === 'VariableDeclaration' && n.declarations.forEach(look));   // the main program first, then anywhere
      walk(tree, look);
      need(at, `Keep the variable ${name}. I change its value to test your program.`);
      return [at, values[name]];
    }).sort((a, b) => b[0].start - a[0].start);
    let js = r.js;
    for (const [n, v] of puts) js = js.slice(0, n.start) + v + js.slice(n.end);
    return plain(js, new Run({inputs, world, seed: 7}));
  };
  const numbers = text => (String(text).match(/-?\d+(\.\d+)?/g) || []).map(Number);
  // Only the functions, classes and plain values, without the lines that drive.
  const drives = n => {   // does working this out move the robot, print or ask? Functions only do that later.
    if (!n || typeof n !== 'object' || FUNCTION.test(n.type || '')) return false;
    if (n.type === 'CallExpression') { let o = n.callee; while (o.type === 'MemberExpression') o = o.object; if (/^(robot|console|prompt|setTimeout|setInterval)$/.test(o.name) || o.type === 'Identifier' && n.callee === o && !KNOWN.includes(o.name)) return true; }
    return Object.keys(n).some(k => k !== 'loc' && [].concat(n[k]).some(drives));
  };
  const partsOnly = () => tree.body.filter(n => {
    if (/^(Function|Class)Declaration$/.test(n.type)) return true;
    if (n.type !== 'VariableDeclaration') return false;
    return n.declarations.every(d => !drives(d.init));
  }).map(n => r.js.slice(n.start, n.end)).join('\n');
  const runWorld = (map, extra) => {
    if (!extra) return now(src, new Run({world: map, seed: 7}));
    return plain(partsOnly() + '\n' + extra, new Run({world: map, seed: 7}));
  };
  const loops = () => ['ForStatement', 'WhileStatement', 'DoWhileStatement', 'ForOfStatement', 'ForInStatement'].some(k => kinds.has(k)) || called.has('forEach');
  const peek = run => name => { try { return run.scope(name); } catch (e) { return undefined; } };
  const get = peek(r);
  const fn = name => { const f = get(name); need(f !== undefined, `I can't find ${name}. Check the name is exactly right.`); need(typeof f === 'function', `${name} should be a function.`); return f; };
  const guarded = (f, args) => {
    // The learner's console and robot belong to the run that made them, so borrow it and put it back.
    const saved = {chunks: r.chunks, size: r.size, live: r.live, events: r.events};
    Object.assign(r, {chunks: [], size: 0, live: false, events: []});
    try {
      const isClass = /^class\b/.test(Function.prototype.toString.call(f));
      const v = isClass ? new f(...copy(args)) : f(...copy(args));
      return [v, r.out];
    } catch (e) {
      if (e instanceof NeedInput) throw new CheckFail("Your function asked for input. It should use what's in the brackets instead.");
      const x = explain(e, src, r);
      throw new CheckFail(`${f.name || 'It'}(${args.map(a => show(a, 1)).join(', ')}) crashed${x.line ? ' on line ' + x.line : ''}. ${[x.help, x.raw && `(${x.raw})`].filter(Boolean).join(' ')}`);
    } finally { r.waiting = false; Object.assign(r, saved); }
  };
  const method = (o, name) => { need(o && typeof o[name] === 'function', `I can't find a method called ${name}.`); const f = (...a) => o[name](...a); Object.defineProperty(f, 'name', {value: name}); return f; };
  const env = {
    need, run, runSrc, runWorld, runParts: extra => runWorld(null, extra), withValues, numbers, loops, get, fn, method, same, show: v => show(v, 1), peek,
    call: (f, ...a) => guarded(f, a)[0], shown: (f, ...a) => guarded(f, a)[1].trim(),
    has: (...k) => k.some(x => kinds.has(x)), calls: (...k) => k.some(x => called.has(x)),
    problems: s => { const c = compile(s); return c.error ? [c.error] : []; }, usesAny: () => !!compile(full).any,
    last: x => x.lines[x.lines.length - 1] || '',
    out: r.out, lines: r.lines, src, world: r.world, events: r.events, clock: r.clock, times: r.times, segments: r.segs, closed: r.closed,
  };
  try { new Function(...Object.keys(env), '"use strict";' + check)(...Object.values(env)); }
  catch (e) { return e instanceof CheckFail ? e.message : `Not quite yet. (${e.name}: ${e.message})`; }
  return null;
}

const makeRun = job => tidy() || new Run({inputs: job.inputs || [], world: job.world, live: true, seed: job.seed == null ? null : job.seed});
function result(job, r) {
  const res = {waiting: r.waiting, error: r.waiting ? null : r.error, events: r.events, world: !!(r.world || job.world), out: r.out};
  if (!r.waiting && !r.error && job.check) { res.checked = true; res.fail = checkStep(job.code, r, job.check, job.world); }
  return res;
}

root.kit = {
  run: job => result(job, now(job.code, makeRun(job))),                    // no waiting, for tests
  runLive: async job => result(job, await live(job.code, makeRun(job), job.quiet)),   // really waits for timers, unless quiet
  rejected(e) { if (NOW && !NOW.error && !(e instanceof NeedInput)) NOW.error = explain(e, '', NOW); },
  syntaxHelp, show, walk, parse, sofar: () => NOW ? NOW.out : '',   // the last three are for trace.mjs
  useLoader(f) { load = f; }, hideWorkerNames,
  useHost(h) { host = h; }, useCompiler(f) { compile = f; },
};
})(typeof self !== 'undefined' ? self : globalThis);
