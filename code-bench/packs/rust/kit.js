// Runs a learner's Rust program in Miri (the Rust project's own interpreter) and checks it.
// Used by worker.js on the iPad and by ../test-engine.mjs in Node. Needs WasiShim from wasi.js.
'use strict';
var makeRust = ({module, libs, parts, emit, needInput}) => {
const {Fd, File, Directory, OpenFile, ConsoleStdout, PreopenDirectory, WASI, wasi} = WasiShim;
const MAX_OUT = 30000, MAX_EVENTS = 12000, MAX_MS = 10000, MAX_MEMORY = 290e6, MAX_REPORT = 1.5e6;
const FOREVER = 'A function kept calling itself and never stopped. It needs an if that ends it.';
const TOO_BIG = 'That used too much memory, so I stopped it. Is something growing for ever, or a function calling itself without end?';
const enc = s => new TextEncoder().encode(s);
class NeedInput extends Error {}
class StopRun extends Error { constructor(help, here) { super(help); this.here = here; } }
class CheckFail extends Error {}

/* ---------------------------------------------------------------- robot */

const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]], NAMES = ['east', 'south', 'west', 'north'];
const COLOURS = {r: 'red', b: 'blue', g: 'green'};
const PLAIN = '############\n#..........#\n#..........#\n#..........#\n#>.........#\n#..........#\n############';
class World {
  constructor(text) {
    const rows = text.replace(/^\n+|\n+$/g, '').split('\n'), w = Math.max(...rows.map(r => r.length));
    this.grid = rows.map(r => r.padEnd(w, '#')); this.bolts = new Set(); this.goal = null; this.tiles = {};
    this.x = this.y = this.d = this.moves = this.actions = 0;
    this.grid.forEach((r, y) => [...r].forEach((c, x) => {
      if ('>v<^'.includes(c)) { this.x = x; this.y = y; this.d = '>v<^'.indexOf(c); }
      else if (c === '*') this.bolts.add(x + ',' + y);
      else if (c === 'G') this.goal = x + ',' + y;
      else if (COLOURS[c]) this.tiles[x + ',' + y] = COLOURS[c];
    }));
    this.start = this.here;
  }
  get here() { return this.x + ',' + this.y; }
  get atGoal() { return this.here === this.goal; }
  get atStart() { return this.here === this.start; }
  get boltsLeft() { return this.bolts.size; }
  get colour() { return this.tiles[this.here] || 'none'; }
  get facing() { return NAMES[this.d]; }
  wall(x, y) { return (this.grid[y]?.[x] ?? '#') === '#'; }
  ahead() { const [a, b] = DIRS[this.d]; let n = 0; while (!this.wall(this.x + a * (n + 1), this.y + b * (n + 1))) n++; return n; }
}

/* ---------------------------------------------------------------- one run */

class Run {
  constructor({inputs = [], world, seed = 7, live = false} = {}) {
    Object.assign(this, {inputs, used: 0, live, seed, out: '', pending: '', last: 0, waiting: false, events: [], error: null});
    this.world = world ? new World(world) : null;
    this.pens = {}; this.segments = 0; this.headings = new Set(); this.first = null; this.end = [0, 0];
    this.reply = null; this.buf = []; this.dec = new TextDecoder(); this.err = ''; this.edec = new TextDecoder();
    this.diags = []; this.panic = null; this.skew = 0; this.slept = 0; this.t0 = performance.now(); this.line = null;
  }
  get lines() { const l = this.out.split('\n').map(x => x.trimEnd()); while (l.length && !l.at(-1)) l.pop(); return l; }
  get closed() { return !!this.first && Math.hypot(this.first[0] - this.end[0], this.first[1] - this.end[1]) < 0.5; }

  write(s) {
    if (!s) return;
    this.out += s;
    if (this.live) { this.pending += s; const now = performance.now(); if (this.used >= this.inputs.length && (this.out.length < 2000 || now - this.last > 50)) this.push(now); }
    if (this.out.length > MAX_OUT) throw new StopRun("That's a huge amount of printing, so I stopped it. Is there a loop that never ends?");
  }
  push(now = performance.now()) { if (this.live && this.pending) { emit(this.pending); this.pending = ''; this.last = now; } }
  event(...e) {
    if (e.some(v => typeof v === 'number' && !Number.isFinite(v))) this.stop('That number is too big to draw.');
    this.events.push(e);
    if (this.events.length > MAX_EVENTS) throw new StopRun("That's a lot of moves, so I stopped it. Is there a loop that never ends?");
  }

  // Program output. Frames from the robot, turtle and rand modules are mixed in: 2, op, length (2 bytes), line (4), data.
  stdout(bytes) {
    let text = 0;
    const plain = to => { if (to > text) this.write(this.dec.decode(bytes.subarray(text, to), {stream: true})); };
    for (let i = 0; i < bytes.length;) {
      if (!this.buf.length && bytes[i] !== 2) { i++; continue; }
      if (!this.buf.length) plain(i);
      this.buf.push(bytes[i++]); text = i;
      const b = this.buf;
      if (b.length >= 8 && b.length === 8 + b[2] + b[3] * 256) { const v = new Uint8Array(b); this.buf = []; this.frame(String.fromCharCode(v[1]), new DataView(v.buffer).getUint32(4, true), v.subarray(8)); }
    }
    plain(bytes.length);
  }
  answer(n) { this.reply = new Uint8Array(new Int32Array([n]).buffer); }
  stop(help) { throw new StopRun(help, true); } // the line is known only for the robot and the turtle
  frame(op, line, d) {
    this.line = line;
    const v = new DataView(d.buffer, d.byteOffset, d.length);
    if (op === '!') return this.answer(this.seed | 0 || 1);
    if ('fblrdcgops'.includes(op)) return this.robot(op, op === 's' ? new TextDecoder().decode(d) : v.getInt32(0, true));
    const id = d[0];
    if ('CIKX'.includes(op)) this.turtle(op, id, new TextDecoder().decode(d.subarray(1)));
    else this.turtle(op, id, v.getFloat64(1, true), v.getFloat64(9, true));
  }
  robot(op, n) {
    if (!this.world) { this.world = new World(PLAIN); this.event('map', PLAIN); }
    const w = this.world;
    if (++w.actions > 4000) this.stop("The robot's battery ran out after 4000 actions. Is there a loop that never ends?");
    if (op === 'f' || op === 'b') {
      if (n < 0) this.stop(op === 'f' ? "robot::forward can't go backwards. Turn round first, or use robot::back." : 'robot::back needs a number that is 0 or more.');
      const s = op === 'f' ? 1 : -1, [a, b] = DIRS[w.d];
      for (; n > 0; n--) {
        const x = w.x + a * s, y = w.y + b * s;
        if (w.wall(x, y)) { this.event('crash'); this.stop('The robot bumped into a wall.'); }
        w.x = x; w.y = y; w.moves++; this.event('go', x, y);
      }
    } else if (op === 'l' || op === 'r') { const t = op === 'r' ? 1 : -1; w.d = (w.d + t + 4) % 4; this.event('turn', t); }
    else if (op === 'd') { const k = w.ahead(); this.event('look', k); this.answer(k); }
    else if (op === 'c') this.answer({red: 1, blue: 2, green: 3}[w.colour] || 0);
    else if (op === 'g') this.answer(+w.atGoal);
    else if (op === 'o') this.answer(+w.bolts.has(w.here));
    else if (op === 'p') { if (!w.bolts.delete(w.here)) this.stop("There's no bolt here to pick up."); this.event('pick', w.x, w.y); }
    else if (op === 's') this.event('say', [...n].slice(0, 60).join(''));
  }

  /* turtle */
  turtle(op, id, a, b) {
    const t = this.pens[id] ??= {x: 0, y: 0, h: 0, down: true, size: 2, pen: 'black', fill: 'black', poly: null, on: true};
    const turn = x => ((x % 360) + 360) % 360, pos = () => this.event('t', id, t.x, t.y, t.h, t.on, t.pen);
    const to = (x, y) => {
      if (t.down) { this.first ??= [t.x, t.y]; this.segments++; this.event('line', t.x, t.y, x, y, t.pen, t.size, id, t.h); this.end = [x, y]; }
      t.x = x; t.y = y; if (!t.down) pos(); t.poly?.push([x, y]);
    };
    const step = d => to(t.x + d * Math.cos(t.h * Math.PI / 180), t.y + d * Math.sin(t.h * Math.PI / 180));
    const mark = () => t.down && this.headings.add(Math.round(turn(t.h) * 10) / 10 % 360);
    if (op === 'N') pos();
    else if (op === 'F') { mark(); step(a); }
    else if (op === 'L') { t.h = turn(t.h + a); pos(); }
    else if (op === 'H') { t.h = turn(a); pos(); }
    else if (op === 'G') { mark(); to(a, b); }
    else if (op === 'O') {
      mark();
      const n = Math.max(8, Math.min(60, Math.floor(10 + Math.sqrt(Math.abs(a)) * 3))), k = 360 / n * (a >= 0 ? 1 : -1), len = 2 * Math.abs(a) * Math.sin(Math.PI / n), h = t.h;
      t.h += k / 2; for (let i = 0; i < n; i++) { step(len); t.h += k; } t.h = h; pos();
    }
    else if (op === 'D') this.event('dot', t.x, t.y, a, t.pen);
    else if (op === 'U') t.down = !a;
    else if (op === 'V') { t.on = !!a; pos(); }
    else if (op === 'W') t.size = a;
    else if (op === 'C') t.pen = a.replace(/ /g, '');
    else if (op === 'I') t.fill = a.replace(/ /g, '');
    else if (op === 'K') this.event('bg', a.replace(/ /g, ''));
    else if (op === 'B') { if (a) t.poly = [[t.x, t.y]]; else { if (t.poly?.length > 2) this.event('fill', t.poly, t.fill); t.poly = null; } }
    else if (op === 'X') this.event('text', t.x, t.y, a, t.pen, 'left', 14);
  }

  /* what Miri sends to the error stream: compiler messages as JSON, panics and eprintln! as text */
  stderr(bytes) {
    this.alive();
    this.err += this.edec.decode(bytes, {stream: true});
    // The regular report lists every function that is running, so it is enormous when one calls itself for ever.
    if (this.err.length > MAX_REPORT) { this.err = ''; throw new StopRun(FOREVER); }
    if (!this.err.includes('\n')) return;
    const ls = this.err.split('\n'); this.err = ls.pop();
    for (const l of ls) {
      if (l.startsWith('{"$message_type"')) { if (l.includes('"level":"error')) try { this.diags.push(JSON.parse(l)); } catch {} continue; }
      const p = l.match(/^thread '.*' .*panicked at (.*):(\d+):\d+:$/);
      if (p) { this.panic = {file: p[1], line: +p[2], text: []}; continue; }
      if (this.panic) { if (!/^note: |^$/.test(l)) this.panic.text.push(l); continue; }
      this.write(l + '\n');
    }
  }
  // Miri reports in regularly while a program runs, which is the one chance to stop a loop that never ends.
  alive() {
    if (performance.now() - this.t0 - this.slept > MAX_MS) throw new StopRun(`That ran for ${MAX_MS / 1000} seconds, so I stopped it. Is there a loop that never ends, a function that keeps calling itself, or a lot of printing? Rust is slower in this kit than on a real computer, so keep big loops small.`);
    if (this.wasi?.inst?.exports.memory.buffer.byteLength > MAX_MEMORY) throw new StopRun(TOO_BIG);
  }
  stdin(size) {
    if (this.reply) { const r = this.reply; this.reply = null; return r; }
    if (this.used >= this.inputs.length) { this.waiting = true; throw new NeedInput(); }
    const v = this.inputs[this.used++]; this.write(v + '\n');
    return enc(v + '\n').subarray(0, size);
  }
  // Sleeping is real only for output nobody has seen yet. A replay or a check skips it by moving the clock.
  sleep(ms) {
    if (this.live && this.used >= this.inputs.length) { this.push(); const end = performance.now() + Math.min(ms, 30000); this.slept += Math.min(ms, 30000); while (performance.now() < end); if (ms > 30000) this.skew += ms - 30000; }
    else this.skew += ms;
  }

  go(files) {
    this.src = files[FILE];
    const self = this, dir = m => new Directory(new Map(Object.entries(m)));
    class In extends Fd { fd_read(n) { return {ret: 0, data: self.stdin(n)}; } fd_fdstat_get() { return {ret: 0, fdstat: new wasi.Fdstat(wasi.FILETYPE_CHARACTER_DEVICE, 0)}; } }
    const src = new Map(Object.entries(files).map(([k, v]) => [k, new File(enc(v))]));
    const w = this.wasi = new WASI(
      ['miri', '--sysroot', '/sysroot', 'kit_root.rs', '--target', 'x86_64-unknown-linux-gnu', '--edition', '2024', '-Cpanic=abort', '-Awarnings', '--error-format=json',
        '-Zmiri-ignore-leaks', '-Zmiri-disable-isolation', '-Zmiri-permissive-provenance', '-Zmiri-preemption-rate=0', '-Zmiri-disable-alignment-check',
        '-Zmiri-disable-data-race-detector', '-Zmiri-disable-stacked-borrows', '-Zmiri-disable-validation', '-Zmiri-report-progress=100000'],
      ['RUST_BACKTRACE=0', 'RUSTC_ICE=0'],
      [new In(), new ConsoleStdout(b => this.stdout(b)), new ConsoleStdout(b => this.stderr(b)), new PreopenDirectory('/tmp', new Map()),
        new PreopenDirectory('/sysroot', new Map([['lib', dir({rustlib: dir({'x86_64-unknown-linux-gnu': dir({lib: new Directory(libs)})})})]])), new PreopenDirectory('/', src)], {debug: false});
    const I = {...w.wasiImport}, view = () => new DataView(w.inst.exports.memory.buffer);
    I.clock_time_get = (id, _, ptr) => { const ms = (id === wasi.CLOCKID_REALTIME ? Date.now() : performance.now()) + this.skew; view().setBigUint64(ptr, BigInt(Math.round(ms * 1e3)) * 1000n, true); return 0; };
    I.poll_oneoff = (inp, out, n, count) => {
      const v = view(); if (n !== 1 || v.getUint8(inp + 8) !== wasi.EVENTTYPE_CLOCK) return wasi.ERRNO_NOTSUP;
      let ns = v.getBigUint64(inp + 24, true); if (v.getUint16(inp + 40, true) & 1) ns -= BigInt(Math.round((performance.now() + this.skew) * 1e6));
      if (ns > 0n) this.sleep(Number(ns) / 1e6);
      const d = view(); d.setBigUint64(out, d.getBigUint64(inp, true), true); d.setUint16(out + 8, 0, true); d.setUint8(out + 10, wasi.EVENTTYPE_CLOCK); d.setUint32(count, 1, true); return 0;
    };
    // The same numbers every time, so a HashMap keeps its order when the program is run again after some typing.
    let n = this.seed | 0;
    I.random_get = (ptr, len) => { const b = new Uint8Array(w.inst.exports.memory.buffer, ptr, len); for (let i = 0; i < len; i++) { n = Math.imul(n, 1103515245) + 12345 | 0; b[i] = n >>> 16; } return 0; };
    this.t0 = performance.now();
    let code = 0, trap;
    try { code = w.start(new WebAssembly.Instance(module, {wasi_snapshot_preview1: I})); }
    catch (e) {
      if (e instanceof StopRun) this.error = {line: e.here ? this.line : null, raw: '', help: e.message};
      else if (!(e instanceof NeedInput)) { trap = e; if (w.inst?.exports.memory.buffer.byteLength > MAX_MEMORY) this.error = {line: null, raw: '', help: TOO_BIG}; }
    }
    this.wasi = null; // let go of the program's memory
    if (this.err) { const l = this.err; this.err = ''; try { this.stderr(enc(l + '\n')); } catch {} }
    if (!this.error && !this.waiting) this.error = this.problem(code, trap);
    this.push();
    return this;
  }
  problem(code, trap) {
    const errs = this.diags.filter(d => d.level === 'error' || d.level.startsWith('error:'));
    if (this.panic) return explainPanic(this.panic);
    const d = errs.find(d => place(d)) || errs[0];
    if (/memory|resource/i.test(d?.message || '') && /exhaust|allocat|out of memory/i.test(d.message)) return {line: null, raw: '', help: TOO_BIG};
    if (d) return explain(d, this.src);
    if (/call stack|recursion/i.test(trap?.message || '')) return {line: null, raw: '', help: FOREVER};
    if (trap) return {line: null, raw: String(trap.message), help: 'Rust itself stopped unexpectedly. Try a smaller program.'};
    if (code) return {line: null, raw: `exit code ${code}`, help: 'The program ended by saying that something went wrong.'};
    return null;
  }
}

/* ---------------------------------------------------------------- errors in plain words */

// Where in the learner's own code a message points. Macros such as println! are followed back to the line that used them.
function place(d) {
  for (const s of [...d.spans.filter(s => s.is_primary), ...d.spans.filter(s => !s.is_primary)])
    for (let x = s; x; x = x.expansion?.span) if (x.file_name === FILE) return x;
  return null;
}
const FILE = 'main.rs';
const HELP = {
  E0382: "This value was moved to a new owner, so the old name can't use it any more. Lend it with &, or make a copy with .clone().",
  E0384: 'This variable can only be set once. Write let mut if you want to change it later.',
  E0596: "You can only change things that are marked mut. Look at where it's made, or at the & that borrows it.",
  E0594: "You can only change things that are marked mut. Look at where it's made, or at the & that borrows it.",
  E0499: 'Two parts of the program want to change the same thing at the same time. Finish with the first borrow before starting the second.',
  E0502: 'Something is still looking at this value, so it can\'t be changed yet. Finish looking first, then change it.',
  E0505: "This value is still borrowed, so it can't be given away yet.",
  E0506: "This value is still borrowed, so it can't be changed yet.",
  E0507: "You can't take a value out of something you only borrowed. Use & to look at it, or .clone() to copy it.",
  E0597: 'The thing being borrowed disappears before the borrow is finished with. Make it earlier, or keep the value itself.',
  E0515: 'This gives back a borrow of something that disappears when the function ends. Give back the value itself, such as a String.',
  E0106: "Rust can't tell how long this borrow lasts. Giving back a String is usually easier.",
  E0381: 'This variable has a name but no value yet. Give it one first.',
  E0004: "This match doesn't cover every case. Add the missing one, or use _ for everything else.",
  E0023: 'This pattern has the wrong number of pieces for that enum choice.',
  E0026: "That field isn't in the struct. Check its spelling.",
  E0027: 'The pattern leaves out a field. Add it, or put .. at the end.',
  E0061: "The number of inputs in the brackets doesn't match what the function asks for.",
  E0063: 'Every field of a struct needs a value. One is missing here.',
  E0069: 'This function promised to give something back, but this return is empty.',
  E0070: 'The left side of = has to be a variable or a field.',
  E0117: "You can only add a trait to your own type. This type isn't yours.",
  E0133: 'That needs unsafe, which these lessons never do.',
  E0252: 'Two things have the same name here.',
  E0255: 'Two things have the same name here.',
  E0267: 'break and continue only work inside a loop.',
  E0268: 'break and continue only work inside a loop.',
  E0282: "Rust can't work out the type. Say what it is, like let n: i32 = ...",
  E0283: "Rust can't work out the type. Say what it is, like let n: i32 = ...",
  E0369: "These two can't be joined with this sign. For text, format!(\"{a}{b}\") always works.",
  E0403: 'Two things have the same name here.',
  E0428: 'Two things have the same name here.',
  E0432: "That isn't in this kit. Rust's own std works, plus robot, turtle and rand::random_range.",
  E0433: "Rust doesn't know that name. Is a use line missing at the top, or is it spelled differently?",
  E0434: "A function can't see variables from outside it. Pass the value in through the brackets.",
  E0560: "That field isn't in the struct. Check its spelling.",
  E0571: 'Only loop can give back a value with break. for and while cannot.',
  E0572: 'return only works inside a function.',
  E0574: 'Rust expected a struct or an enum choice here.',
  E0583: 'Everything lives in one file in this kit. Write mod name { ... } with the code inside.',
  E0600: "That sign can't be used on this type.",
  E0601: 'Every Rust program needs fn main() { } to start from.',
  E0603: 'This is private. Put pub in front of it where it is made.',
  E0604: 'Only a u8 can be turned into a char with as.',
  E0605: "as only changes number types. For text into a number, use .parse().",
  E0606: "as can't change this directly. If there's a & involved, put * in front of the value first.",
  E0608: "Square brackets don't work on this type. For a letter in some text, use .chars().nth(n).",
  E0609: "There's no field with that name. Check the spelling.",
  E0610: "This is a plain number, so it has no fields.",
  E0614: "There's no need for a * here. This isn't a borrow.",
  E0615: 'That is a method, so it needs brackets: ().',
  E0616: 'This field is private. Put pub in front of it, or add a method that gives it back.',
  E0618: "You put ( ) after something that isn't a function.",
  E0689: 'Rust needs to know which kind of number this is. Write it like 2.0_f64.',
  E0716: 'The value being borrowed is thrown away at the end of this line. Give it a name with let first.',
};
const tick = m => m.match(/`([^`]*)`/g)?.map(x => x.slice(1, -1)) || [];
function near(d) { // the compiler's own "a similar name exists"
  for (const c of d.children) for (const s of c.spans) if (s.suggested_replacement && /similar name|similarly named/.test(c.message + (s.label || ''))) return s.suggested_replacement;
  return null;
}
const short = t => t.replace(/\b(?:std|alloc|core)::(?:string|vec|option|result|collections|fmt)::(?=[A-Z])/g, '');
// The usual slips of someone who knows Python, found by looking at the line as well as at Rust's message.
const OPEN = 'The value is still wrapped in a Result. Add .unwrap() to get it out, or use match to handle both cases.';
const MIXED = 'One side is text and the other is a number. Turn the text into a number with .parse().unwrap().';
const ROBOT = /^(forward|back|left|right|distance|colour|at_goal|on_bolt|pick_up|say)$/;
const TYPES = {int: 'i32', integer: 'i32', float: 'f64', double: 'f64', str: 'String', string: 'String', boolean: 'bool', list: 'Vec<i32>', dict: 'HashMap'};
function slip({d, m, code, label, a, now, before, all, sel, line, at}) {
  const all2 = m + ' ' + label; let x;
  if (!code) {
    if (/unknown start of token: \\u\{20(1[89]|1[cd])\}/.test(m)) return 'These are curly quotes. Rust needs straight ones: " for text and \' for one letter. Delete them and use the quote key under the code.';
    if (/unknown start of token: \\u\{201[0-5]\}|unknown start of token: \\u\{2212\}/.test(m)) return 'This is a long dash. Delete it and type a plain minus sign.';
    if (/\belif\b/.test(now)) return 'In Rust, elif is written else if.';
    if (/^\s*#(?!!?\[)/.test(now)) return 'A comment in Rust starts with //, not #.';
    if (/^\s*Let\b/.test(now)) return 'let is written with a small l.';
    if (/^\s*let\s+(mut\s+)?\d/.test(now)) return "A name can't start with a digit. Put a letter first.";
    if ((x = now.match(/^\s*let\s+(\w+)\s+mut\b/))) return `mut goes before the name: let mut ${x[1]}.`;
    if ((x = now.match(/^\s*let\s+(?:mut\s+)?(?!mut\b)(\w+)[ -]+(\w+)\s*[=:]/))) return `A name has to be one word. Join the parts with _, like ${x[1]}_${x[2]}.`;
    if ((x = now.match(/^\s*let\s+(?:mut\s+)?(\w+)\s*([-+*\/])=/))) return `No let this time, because ${x[1]} is already there. Write ${x[1]} ${x[2]}= and the number.`;
    if (/`self` parameter is only allowed/.test(m)) return 'A function with self belongs inside an impl block, like impl Robot { }. Check where its brackets end.';
    if (/struct literal body without path/.test(m)) return "Put the struct's name in front of the { }, like Robot { battery: 100 }.";
    if (/^\s*case\b/.test(now)) return 'Leave out the word case. An arm of a match is just what to look for, then =>.';
    if (/^\s*else\s*=>/.test(now)) return 'In a match, "anything else" is written _ =>.';
    if (/\}\s*;\s*else\b/.test(now) || /^\s*else\b/.test(now) && /^\s*\}\s*;\s*$/.test(before)) return "There can't be a semicolon between } and else.";
    if (/^\s*else\b/.test(now) && /found keyword `else`/.test(m)) return 'else has to come straight after the } of its if.';
    if ((x = now.match(/\((\w+)\s*=>/))) return `The input of a closure goes between bars: |${x[1]}| and then what to do.`;
    if (/unexpected `==`/.test(m) && /^\s*let\b/.test(now)) return 'One = stores a value. Two of them, ==, compare.';
    if (/^\s*mut\s+\w/.test(now)) return 'Start with let: let mut, then the name.';
    if (/\b(if|while)\b.*\bnot\b/.test(now)) return 'Rust writes not as !, like if !done. For a comparison, turn the sign round or put brackets after the !.';
    if (/\b(if|while)\b.*=>/.test(now)) return 'Greater than or equal is written >=.';
    if (/\b(if|while)\b.*=</.test(now)) return 'Less than or equal is written <=.';
    if (/(&&|\|\|)\s*[<>=]/.test(now)) return 'Each side of && or || needs its own full comparison, like n > 3 && n < 9.';
    if (/\bif\b.*\bthen\b/.test(now) || /\bif\b.*\bthen\b/.test(before)) return 'Rust has no then. Put { straight after the question.';
    if (/^\s*for\s*\(/.test(now) || /^\s*for\b.*\bin\b[^.]*(,|\bto\b)/.test(now)) return 'A counting loop in Rust looks like for i in 0..5 { }.';
    if (/expected `\{`, found `:`/.test(m)) return 'Rust uses { and } here, where Python has a colon and spaces.';
    if (/^\s*fn\s+\w+\s*\{/.test(now)) return 'A function needs brackets after its name, even when they are empty: fn hello() { }.';
    if (/expected one of `->`, `where`, or `\{`/.test(m)) return 'The code of a function goes between { and }. The { is missing.';
    if (/following `match` arm/.test(m)) return 'Each line of a match ends with a comma. One is missing here.';
    if (/found `->`/.test(m) && /=>/.test(m)) return 'In a match, the arrow is =>, not ->.';
    if (/struct fields are separated/.test(m)) return 'The fields of a struct are separated by commas, not semicolons.';
    if (/expected `:`, found `=`/.test(m)) return "A struct says what type each field has, like battery: i32. The values come later, when you make one.";
    if (/macro expansion ignores|missing `fn`|expected item|non-item/.test(m) && /^\s*(e?print|let|for|if|while|loop|robot|\w+\()/.test(now)) return 'This line is outside every function. Move it between the { and } of fn main.';
    if (/expected `,`, found `\+`/.test(m)) return "println! doesn't join things with +. Put {} where the value goes and the value after a comma: println!(\"Speed: {}\", 5).";
    if (/negative integers cannot be used to index/.test(m)) return "Positions can't be negative in Rust. The last one is v[v.len() - 1].";
    if (/no postfix|no prefix/.test(m)) return 'Rust has no ++ or --. Write x += 1 or x -= 1.';
    return '';
  }
  const std = /`(Vec|String|str|HashMap|&str)\b/.test(m);
  switch (code) {
    case 'E0689': if (/\.\.=?\s*\w+\s*\./.test(now)) return 'Put brackets round the range first, like (0..5).rev().'; break;
    case 'E0614': if (/\*\*/.test(now)) return 'Rust has no **. For powers, use .pow(), like 2_i32.pow(3).'; break;
    case 'E0616': if (std) return `${a} is a method here, so it needs brackets: .${a}()`; break;
    case 'E0615': return `${a} is a method, so it needs brackets: .${a}()`;
    case 'E0046': return `This impl leaves out something the trait asks for: ${tick(m).at(-1) || tick(label)[0] || 'a method'}.`;
    case 'E0407': return `The trait has no method called ${a}. Check the spelling, or put it in its own impl.`;
    case 'E0317': return 'This if gives back a value, so it needs an else that gives one back too.';
    case 'E0424': return 'This function has no self yet. Put &self in its brackets to look at the fields, or &mut self to change them.';
    case 'E0428': case 'E0255': if (/^(robot|rand|turtle|kit)$/.test(a)) return `The name ${a} is already used by this kit. Names of types start with a capital letter, like ${a[0].toUpperCase() + a.slice(1)}.`; break;
    case 'E0061': if (/robot::(left|right)\(/.test(now)) return 'The robot always turns a quarter turn, so leave the brackets empty.';
      if ((x = m.match(/takes (\d+) arguments? but (\d+)/))) return `This needs ${x[1] === '0' ? 'nothing' : x[1] === '1' ? '1 value' : x[1] + ' values'} in the brackets, but it got ${x[2]}.`; break;
    case 'E0530': if (/tuple variant/.test(m)) return `This choice carries something. Give it a name in brackets, like ${sel || 'Some'}(n).`; break;
    case 'E0368': if (/`(str|String|&str)`/.test(m)) return MIXED;
      if (/`&mut/.test(m)) return `This is a borrow. Put * in front to change the value it points to, like *${(sel || now.trim()).split(/\W/)[0] || 'n'} += 1.`; break;
    case 'E0594': case 'E0596':
      if (/HashMap/.test(m)) return 'To set a value in a HashMap, use .insert(key, value).';
      if (/`self/.test(m) && /&` reference/.test(all2)) return "This method only borrowed self to look at. Write &mut self in its brackets if it changes something.";
      if (/&` reference/.test(all2)) return "This was lent with &, which is only for looking. To change it, lend it with &mut, in the function's brackets and in the call.";
      if ((x = tick(m).at(-1)) && /not declared as mutable/.test(m)) return `Write let mut ${x} where ${x} is made, so that it can change.`; break;
    case 'E0369': case 'E0277':
      if (/is not an iterator/.test(m)) {
        if (/^`&&/.test(m)) return 'This is a borrow already. Take away the & after in, like for n in list.';
        if (/`&?(str|String)`/.test(m)) return 'To go through text letter by letter, write for c in text.chars().';
        break;
      }
      if (/value of type `Vec<.*cannot be built/.test(m)) {
        x = m.match(/elements of type `([^`]*)`/)?.[1] || '';
        return x[0] === '&' ? 'The items are still borrowed here, so the type needs an & too' + (/\{/.test(x) ? ', like Vec<&i32>.' : `: Vec<${x}>.`) : /^\{/.test(x) || !x ? "The list's type doesn't fit what arrives on the belt." : `The belt carries ${x} here, so the list should be a Vec<${x}>.`;
      }
      if ((x = m.match(/trait bound `(\w+): (\w+)` is not satisfied/)) && new RegExp(`\\btrait\\s+${x[2]}\\b`).test(all)) return `${x[1]} doesn't keep the ${x[2]} promise yet. Write impl ${x[2]} for ${x[1]} { } with the promised methods in it.`;
      if (/^`\(\)` doesn't implement/.test(m)) return /\.\w+\([^)]*\)\s*\)/.test(now) && !/\bself\b/.test(all) ? 'This gives nothing back, so there is nothing to print. Do it on its own line first, and then print.' : (/\w+\([^()]*\)\s*\)/.test(now) ? 'This function gives nothing back, so there is nothing to print. Add -> and a type to it, or call it without println!.' : 'There is nothing inside this. Is there a semicolon after the value where it was made?');
      if (/Result</.test(m) && !/doesn't implement|`\?`/.test(m)) return OPEN;
      if (!/indexed/.test(m) && /`&*(str|String)`/.test(m) && /`&*(\{?(integer|float)\}?|[iuf]\d+|usize)`/.test(m)) return /multiply/.test(m) ? 'To repeat text, use .repeat(3).' : /cannot add/.test(m) ? 'One side is text and the other is a number. For a sum, turn the text into a number with .parse().unwrap(). To join them, use format!("{a}{b}").' : MIXED;
      if (/cannot (subtract|divide|multiply|calculate)/.test(m) && (m.match(/`&*(str|String)`/g) || []).length === 2) return 'These are both text. To do sums, turn them into numbers with .parse().unwrap().';
      if (/fn\(|fn item/.test(m)) return 'This is a function, so it needs brackets after its name: ().';
      if (/Option</.test(m) && !/doesn't implement/.test(m) && !/`\?`/.test(m)) return 'This value is still wrapped in an Option. Open it first with match, if let or .unwrap_or(...).';
      if (/doesn't implement/.test(m) && /`Option</.test(m)) return 'This is an Option, so there may be nothing inside. Open it with match or if let, or show it with {:?}.';
      if (/cannot multiply `&?(str|String)/.test(m)) return 'To repeat text, use .repeat(3).';
      if (/cannot add/.test(m) && /str|String/.test(m)) return 'Rust joins text with format!, like format!("{a}{b}").';
      if (/rand::Pick/.test(m)) return 'random_range needs one range, like rand::random_range(1..=6).';
      if (/compare/.test(m) && /&/.test(m)) return 'One of these is a borrow and the other is a plain value. Put * in front of the borrow.';
      if (/binary operation `[<>]=?`/.test(m) && /&/.test(m)) return 'One of these is a borrow and the other is a plain value. Put * in front of the borrow.';
      break;
    case 'E0599':
      if (/\.(map|filter|sum|count)\(/.test(now) && /Vec<|array|`\[/.test(m) && /^(map|filter|sum|count|Vec)/.test(a)) return 'Put the list on the belt first, with .iter() in front.';
      if (/no variant/.test(m)) return `The enum ${tick(m)[1]} has no choice called ${a}. Check the spelling.`;
      if (/^(push|pop|insert|remove)$/.test(a) && /for array/.test(m)) return 'A list in plain [ ] has a fixed size. Make it with vec![...] if it should grow.';
      if (/^push/.test(a) && /str/.test(m)) return 'Text in quotes is a &str, which can\'t grow. Make it a String with .to_string(), and use let mut.';
      break;
    case 'E0433':
      if (a === 'Robot') return 'robot is written with a small r, like robot::forward(3).';
      if (a === 'Turtle') return 'Put use turtle::Turtle; on the first line.';
      if (a === 'HashMap') return 'Put use std::collections::HashMap; on the first line.';
      if (a === 'io') return 'Write std::io, or put use std::io; on the first line.';
      break;
    case 'E0423': case 'E0425': case 'E0412': case 'E0405': case 'E0574': case 'E0532':
      if (code === 'E0532' && /found unit variant/.test(m)) return `${tick(m).at(-1)} carries nothing, so leave out the brackets.`;
      if (code === 'E0532' && /found tuple variant/.test(m)) return `This choice carries something. Give it a name in brackets, like ${sel || a}(n).`;
      if (/cannot find type/.test(m)) return TYPES[a] ? `Rust's name for this type is ${TYPES[a]}, not ${a}.` : '';
      const isType = /^(Turtle|HashMap|String|Vec)$/.test(a) || new RegExp(`\\b(struct|enum|trait)\\s+${a}\\b`).test(all);
      if (!isType && /^[A-Z]/.test(a) && new RegExp(`\\blet\\s+(mut\\s+)?${a.toLowerCase()}\\b`).test(all)) return `Did you mean ${a.toLowerCase()}? Capital letters matter in a name.`;
      if (isType && (x = now.match(new RegExp(`\\b${a}\\s*\\.\\s*(\\w+)\\s*\\(`)))) return `Use two colons after a type's name: ${a}::${x[1]}().`;
      if (a === 'robot' && /\blet\s+(mut\s+)?robot\b/.test(all)) return "A function can't see another function's variables. Use the name of its own input.";
      if (/^[A-Z]/.test(a) && new RegExp(`\\benum\\s+${a}\\b`).test(all) && /\./.test(now)) return `Use two colons after an enum's name, like ${a}::${now.match(new RegExp(`\\b${a}\\s*\\.\\s*(\\w+)`))?.[1] || 'Name'}.`;
      if (/^[A-Z]/.test(a) && new RegExp(`\\bstruct\\s+${a}\\b`).test(all)) return `Make a struct with curly brackets and field names, like ${a} { ... }.`;
      if ((x = all.match(new RegExp(`\\benum\\s+(\\w+)[^}]*\\b${a}\\b`))) && /^[A-Z]/.test(a)) return `Put the enum's name first: ${x[1]}::${a}.`;
      if (/in module `robot`/.test(m)) return near(d) ? '' : `The robot can't do ${a}. It knows forward, back, left, right, distance, colour, at_goal, on_bolt, pick_up and say.`;
      if (/in module `rand`/.test(m)) return 'In this kit, rand has rand::random_range(1..=6) and rand::random_bool(0.5).';
      if (a === 'random_range') return 'Write rand::random_range, with rand:: in front.';
      if (ROBOT.test(a) && /cannot find function/.test(m)) return `Write robot::${a}, with robot:: in front.`;
      if (d.children.some(c => /available field/.test(c.message + c.spans.map(s => s.label).join())) || d.spans.some(s => /field/.test(s.label || ''))) return `If you mean the field, write self.${a}.`;
      if (/cannot find function/.test(m) && !near(d) && !/^(print|input|len|range|int|str|float|println|format|vec|panic)$/.test(a)) return `There's no function called ${a}. Check the spelling, or write it with fn.`;
      break;
    case 'E0308': {
      const w = label.match(/expected (?:\w+ )?`([^`]*)`/)?.[1] || '', f = label.match(/found (?:\w+ )*`?([^`]*)`?$/)?.[1] || '';
      if (w === 'char' && /str$/.test(f)) return "A char is one letter in single quotes, like 'h'.";
      if (w === 'str') return 'Text in quotes has the type &str. Write &str, or leave the type out.';
      if (w === 'bool' && !/\b(if|while)\b/.test(now)) return 'This needs true or false.';
      if (/types differ in mutability/.test(label)) return 'This wants to change the value, so lend it with &mut instead of &.';
      if (w === '&&_' || /^&&/.test(w) && !/^&/.test(f)) return 'filter lends each item twice, so put ** in front to compare it, like **d < 50.';
      if (/^(Map|Filter|Rev|Iter|StepBy)</.test(f)) return /integer|float|^[iuf]\d+$/.test(w) ? 'The items are still on the belt. Finish with .sum() to add them up.' : 'The items are still on the belt. Finish with .collect() to pack them into a list.';
      if (/^Vec</.test(w) && /^Iter|Iter</.test(f)) return 'The items are still on the belt. Finish with .collect() to pack them into a list.';
      if (/^Result</.test(f) && !/^(Result|\(\)$)/.test(w)) return OPEN;
      if (/have incompatible types/.test(m) && /`\(\)`/.test(label)) return 'One side gives a value and the other only does something. To change a variable, use = or +=, not just +.';
      if (/have incompatible types/.test(m)) {
        const [e, g] = (label.match(/expected (.*), found (.*)/) || ['', '', '']).slice(1).map(t => t.replace(/`/g, ''));
        const text = t => /^&*(str|String)$/.test(t), whole = t => /^(integer|[iu](\d+|size))$/.test(t), point = t => /^(floating-point number|f\d+)$/.test(t), number = t => whole(t) || point(t);
        if (text(e) && text(g)) return 'One side is a &str and the other is a String. Add .to_string() to the text in quotes.';
        if (whole(e) && point(g) || point(e) && whole(g)) return 'One side is a whole number and the other has a decimal point. Write 1.0 instead of 1.';
        return text(e) && number(g) || number(e) && text(g) ? 'Both sides have to give the same kind of value: both text, or both numbers.' : 'Both sides have to give the same type.';
      }
      const test = now.match(/\b(?:if|while)\b([^{]*)/); // the question of an if, up to its first {
      if (test && at < test.index + test[0].length && /[<>]|[=!]=/.test(test[1]) && (/^&?(str|String)$/.test(w) && /integer|float|^[iuf]\d+$/.test(f + label) || /integer|float|^[iuf]\d+$/.test(w) && /(str|String)$/.test(f))) return MIXED;
      if (/^&?str$/.test(w) && f === 'String' && /\w\s*\+\s*\w/.test(now)) return 'These are both text. For a sum, turn each one into a number with .parse().unwrap(). To join them, use format!("{a}{b}").';
      if (w === '()' && f) { // a value that isn't last, in a function that does give something back
        const up = all.split('\n').slice(0, line).reverse().find(l => /\bfn\s+\w/.test(l));
        if (up && /->/.test(up)) return /\.(insert|pop|remove|push|entry)\(/.test(sel) ? 'A semicolon ; is missing at the end of this line.' : "This value isn't used for anything. If it's the function's answer, write return in front of it. If not, store it with = or +=, or end the line with a semicolon.";
      }
      if (w === '&_') return "One side is a borrow and the other is a plain value. Put * in front of the borrow, like *n > 3.";
      if (/^&(mut )?([iuf]\d+|usize)$/.test(w) && !/^&/.test(f)) return /^\s*\w+\s*=[^=]/.test(now) ? 'This is a borrow. Put * in front to change the value it points to, like *n = 10.' : `This needs a borrow. Put ${/mut/.test(w) ? '&mut' : '&'} in front of the variable.`;
      break;
    }
  }
  return '';
}
// The line as Rust itself would write it, when it has a fix to suggest.
function suggestion(d) {
  for (const c of d.children) {
    const fix = c.spans.filter(s => s.suggested_replacement != null && s.file_name === FILE);
    if (!fix.length || fix.some(s => s.line_start !== fix[0].line_start || s.line_end !== s.line_start || /\n/.test(s.suggested_replacement) || /HasPlaceholders|Unspecified/.test(s.suggestion_applicability))) continue;
    let t = [...(fix[0].text[0]?.text || '')];
    for (const s of [...fix].sort((x, y) => y.column_start - x.column_start)) t.splice(s.column_start - 1, s.column_end - s.column_start, s.suggested_replacement);
    t = t.join('').trim(); if (t && t.length < 90) return `Rust suggests: ${t}`;
  }
  return '';
}
function explain(d, src = '') {
  const p = place(d), line = p?.line_start || null, m = d.message, code = d.code?.code, [a, b] = tick(m), label = d.spans.find(s => s.is_primary)?.label || '';
  let raw = `error${code ? `[${code}]` : ''}: ${m}${label && !m.includes(label) ? `\n${label}` : ''}`, help = HELP[code] || '';
  const s = near(d), shown = (p?.text?.[0]?.text || '');
  if (code === 'E0425' || code === 'E0423' || code === 'E0412' || code === 'E0405') {
    const what = tick(m).at(-1) || a;
    help = s ? `Rust doesn't know the name ${a}. Did you mean ${s}?` : code === 'E0412' || code === 'E0405' ? `Rust doesn't know a type called ${a}. Check the spelling and capital letters.` : `Rust doesn't know the name ${a}. If it's text, it needs double quotes. If it's a variable, make it first with let.`;
    if (/^(print|input|len|range|int|str|float)$/.test(a)) help = {print: 'In Rust, printing is println!("..."), with an exclamation mark.', input: 'Rust has no input(). Use std::io::stdin().read_line(&mut text).', len: 'In Rust the length is a method: name.len().', range: 'In Rust a range is written 0..10.', int: 'To turn text into a number, use text.trim().parse().', float: 'To turn text into a number, use text.trim().parse().', str: 'To turn a number into text, use n.to_string().'}[a];
    else if (/^(println|format|vec|print|panic)$/.test(what)) help = `${what} is a macro, so it needs an exclamation mark: ${what}!`;
    else if (/^(robot|turtle|rand)$/.test(a)) help = `Use two colons after ${a}, like ${ {robot: 'robot::forward(3)', turtle: 'turtle::Turtle', rand: 'rand::random_range(1..=6)'}[a]}.`;
    else if (/^(true|false)$/i.test(a)) help = `In Rust, ${a.toLowerCase()} is written with a small letter.`;
  } else if (/cannot find macro/.test(m)) help = s ? `There's no macro called ${a}!. Did you mean ${s}!?` : `There's no macro called ${a}!. Check the spelling.`;
  else if (code === 'E0308') {
    const want = label.match(/expected `([^`]*)`, found `([^`]*)`/) || label.match(/expected (.*?), found (.*)/);
    const [w, f] = want ? [want[1], want[2]].map(t => t.replace(/`/g, '')) : ['', ''], number = /integer|floating|^[iu](\d+|size)$|^f\d+$/;
    if (d.children.some(c => /compare for equality/.test(c.message))) help = 'One = stores a value. To compare two things, use ==.';
    else if (number.test(w) && /str$|String$/.test(f)) help = 'This needs a number, but it got text. Take the quotes away, or turn text into a number with .parse().unwrap().';
    else if (/^&?str$|String$/.test(w) && number.test(f)) help = 'This needs text, but it got a number. Use format!("{n}") or .to_string().';
    else if (/^&?String$/.test(w) && /str$/.test(f)) help = 'This needs a String, but text in quotes is a &str. Add .to_string() after it.';
    else if (/str$/.test(w) && /String$/.test(f)) help = 'This needs a borrowed &str, but it got a String. Put & in front of it.';
    else if (w === '()' ) help = "This gives back a value where nothing was expected. Is a semicolon missing, or is the function missing its -> type?";
    else if (f === '()') help = `This should give back ${w || 'a value'}, but it gives nothing. Is there a semicolon after the last line that shouldn't be there?`;
    else if (/^&/.test(w) && !/^&/.test(f) && w.replace(/^&(mut )?/, '').split('<')[0] === f.split('<')[0]) help = `This needs a borrow. Put ${/^&mut/.test(w) ? '&mut' : '&'} in front of it.`;
    else if (/^&mut/.test(w) && /^&/.test(f)) help = 'This wants to change the value, so lend it with &mut instead of &.';
    else if (/^&/.test(f) && !/^&/.test(w)) help = `This is a borrow of the value, not the value itself. Put * in front of it, or use .clone().`;
    else if (w === 'bool') help = 'An if or while needs something that is true or false, like n > 0.';
    else if (/^(Option|Result)/.test(f)) help = `The value is still wrapped in ${f.slice(0, 6)}. Open it with match, if let or .unwrap_or(...).`;
    else if (/^(Option|Result)/.test(w)) help = `This should be wrapped: ${w[0] === 'O' ? 'Some(...)' : 'Ok(...)'}.`;
    else if (/floating|f64|f32/.test(w) && /integer|[iu]\d+|size/.test(f)) help = 'This needs a number with a decimal point. Write 2.0 instead of 2, or add as f64.';
    else if (/integer|^[iu]\d+$|size/.test(w) && /floating|f64|f32/.test(f)) help = 'This needs a whole number, but it got one with a decimal point.';
    else if (/^[iu](\d+|size)$/.test(w) && /^[iu](\d+|size)$/.test(f)) help = `These are different kinds of whole number. Change one with as ${w}.`;
    else help = w ? `Rust wanted ${w} here but found ${f}.` : "The types here don't match.";
  } else if (code === 'E0277') {
    if (/cannot (add|subtract|multiply|divide|calculate)/.test(m) || /can't compare/.test(m)) help = /float|f64|f32/.test(m) ? "Rust won't mix whole numbers and decimals. Turn one into the other with as f64 or as i32." : 'These two are different types, so they can\'t be used together. Change one with as, or check for a missing & or *.';
    else if (/doesn't implement `.*Display`|cannot be formatted with the default/.test(m + label)) help = 'println! doesn\'t know how to show this with {}. Try {:?} instead. For your own struct or enum, add #[derive(Debug)] above it.';
    else if (/doesn't implement `.*Debug`|cannot be formatted using `\{:\?\}`/.test(m + label)) help = 'To show this with {:?}, put #[derive(Debug)] on the line above its struct or enum.';
    else if (/cannot be indexed/.test(m)) help = /indexed by `&?(str|String)`/.test(m) ? 'A position is a number, without quotes.' : /type `&?(str|String)`/.test(m) ? "You can't pick a letter out of text with [ ]. Use .chars().nth(n)." : 'A position in a list must be a usize. Add as usize to the number.';
    else if (/is not an iterator/.test(m)) help = 'A for loop needs a list or a range, like 0..5.';
    else if (/\?/.test(m)) help = 'The ? only works in a function that gives back a Result or an Option.';
    else help = "This type can't do what you're asking of it here.";
  } else if (code === 'E0599') {
    help = s ? `There's no ${a} here. Did you mean ${s}?` : `This kind of value has no ${a}. Check the name after the dot.`;
    if (/^(append|add|size|length|upper|lower|split_whitespace|push_back)$/.test(a) && !s) help = {append: 'To add to the end of a Vec, use .push().', add: 'To add to a Vec use .push(). For a HashMap use .insert().', length: 'The length is .len().', size: 'The length is .len().', upper: 'Use .to_uppercase().', lower: 'Use .to_lowercase().'}[a] || help;
    if (/clone/.test(a)) help = 'Put #[derive(Clone)] on the line above the struct or enum, so it can be copied.';
  } else if (code === 'E0369' && /binary operation `==`/.test(m)) help = 'To compare your own type with ==, put #[derive(PartialEq)] on the line above it.';
  else if (code === 'E0382' && /in previous iteration of loop/.test(label)) help = 'The first time round the loop moved this value away, so it is gone the second time. Lend it with &, or use .clone().';
  else if (!code || !HELP[code] && !/^E0(425|423|412|405|308|277|599|369|382)$/.test(code)) {
    if (/format argument must be a string literal/.test(m)) help = 'println! needs text in quotes first, like println!("{}", speed).';
    else if (/unclosed delimiter/.test(m)) help = 'A bracket was opened but never closed. Check that every { has its }.';
    else if (/mismatched closing|unexpected closing/.test(m)) help = "These brackets don't match. One is missing, or it's the wrong kind.";
    else if (/unterminated double quote/.test(m)) help = 'Some text is missing its closing double quote.';
    else if (/unterminated character|character literal may only|lifetime/.test(m)) help = 'Single quotes are for one letter. Text needs double quotes.';
    else if (/expected `;`/.test(m) || /expected one of .*`;`/.test(m) && p && !shown.slice(0, p.column_start - 1).trim()) help = 'A semicolon ; is missing at the end of a line, here or just before.';
    else if (/never read|never used|format argument|positional argument/.test(m)) help = 'The number of { } in the text doesn\'t match the number of things after it.';
    else if (/invalid format string/.test(m)) help = 'Only a name or a number can go inside { } in the text. Work it out first with let, or put it after a comma.';
    else if (/comparison operators cannot be chained/.test(m)) help = 'Rust can only compare two things at a time. Join two comparisons with &&.';
    else if (/expected `\{`/.test(m)) help = 'Rust wants curly brackets { } round the code that belongs to an if, loop or function.';
    else if (/^`(and|or|not)`|`(and|or|not)` is not/.test(m)) help = 'Rust writes and as &&, or as ||, and not as !.';
    else if (/overflow|out of range/.test(m)) help = "This number doesn't fit in its type.";
    else if (/expected one of `:`, `@`/.test(m)) help = 'Each input of a function needs a type, like n: i32.';
    else if (/type annotations needed/.test(m)) help = HELP.E0282;
    else if (/index out of bounds/.test(label)) help = "That position isn't in the list. Counting starts at 0, so the last one is the length minus 1.";
    else if (/by zero/.test(label)) help = "You can't divide by zero.";
    else if (/this operation will panic|unconditional/.test(m)) help = 'Rust can already see that this line would crash.';
    else help = suggestion(d) || "Rust can't read this line. Look for a missing bracket, quote, comma or semicolon, here or on the line above.";
  }
  const w = shown.trim().split(/[\s(]/)[0], low = /expected one of|expected `|expected expression|expected item/.test(m);
  if (low && /^(def|elif|import|class|print|var|function|int)$/.test(w)) help = {def: 'Rust functions start with fn, not def.', elif: 'In Rust, elif is written else if.', import: 'Rust uses use, not import.', class: 'Rust has no class. Use struct for the data and impl for the methods.', print: 'In Rust, printing is println!("...").'}[w] || 'Rust makes a variable with let.';
  const ls = src.split('\n');
  help = slip({d, m: short(m), code: code && /^E\d/.test(code) ? code : '', label, a: a || '', now: shown, before: ls[(line || 1) - 2] || '', all: src, line, at: (p?.column_start || 1) - 1, sel: p ? shown.slice(p.column_start - 1, p.column_end - 1) : ''}) || help;
  if (code === 'E0601') raw = raw.replace(/kit_root(\.rs)?/g, (_, x) => x ? 'main.rs' : 'your program');
  // Rust's own report is worth learning to read, so it is kept in full for the output.
  const report = (p ? d.rendered : '').replace(/^.*For more information about this error.*$/m, '').trimEnd();
  return {line, raw: short(raw), help: help || 'Rust found a problem here. Read its message above.', report: short(report)};
}
function explainPanic({file, line, text}) {
  const m = text.join('\n').trim(), raw = `panicked: ${m}`;
  const help = /index out of bounds/.test(m) ? "That position isn't in the list. Counting starts at 0, so the last one is the length minus 1."
    : /divide by zero|remainder with a divisor of zero/.test(m) ? "You can't divide by zero. Check for 0 before you divide."
    : /attempt to .* with overflow/.test(m) ? 'The answer doesn\'t fit in this kind of number. An i32 goes up to about 2 billion. A u8 holds 0 to 255, and types with a u can\'t go below 0.'
    : /unwrap\(\)` on a `None`/.test(m) ? 'There was nothing inside this Option, and .unwrap() crashes on None. Use match or if let to handle both cases.'
    : /unwrap\(\)` on an `Err`/.test(m) ? 'This went wrong, and .unwrap() crashes on an Err. If it came from typed text, was it really a number? Use match to handle both cases.'
    : /no entry found for key/.test(m) ? "That key isn't in the HashMap. Use .get(key), which gives an Option, when it might be missing."
    : /assertion/.test(m) ? "This assert isn't true yet. That's a test telling you what to fix."
    : /not yet implemented/.test(m) ? "There's still a todo!() here. Replace it with your own code."
    : /char boundary/.test(m) ? 'That cuts a letter in half. Use .chars() to work with letters.'
    : /empty range/.test(m) ? 'The range has no numbers in it. The smaller number goes first.'
    : /internal error: entered unreachable/.test(m) ? 'The program got to a place that was marked unreachable.'
    : 'The program panicked. That is Rust stopping on purpose because something went wrong.';
  return {line: file === FILE ? line : null, raw, help};
}

/* ---------------------------------------------------------------- reading the learner's program */

// Blanks out comments, and text in quotes too when `quotes` is true. Every character keeps its place.
function blank(src, quotes) {
  let o = '', i = 0; const pad = s => s.replace(/[^\n]/g, ' ');
  while (i < src.length) {
    const r = src.slice(i); let m;
    if (r.startsWith('//')) { const n = r.indexOf('\n'), s = n < 0 ? r : r.slice(0, n); o += pad(s); i += s.length; }
    else if (r.startsWith('/*')) { let d = 0, j = 0; do { if (r.startsWith('/*', j)) { d++; j += 2; } else if (r.startsWith('*/', j)) { d--; j += 2; } else j++; } while (d && j < r.length); o += pad(r.slice(0, j)); i += j; }
    else if ((m = r.match(/^b?r(#*)"[^]*?"\1/)) && !/\w/.test(src[i - 1] || '') || (m = r.match(/^"(?:\\[^]|[^"\\])*"?/)) || (m = r.match(/^'(?:\\(?:x..|u\{[^}]*\}|.)|[^\\'\n])'/u))) { o += quotes ? m[0][0] + pad(m[0].slice(1, -1)) + m[0].slice(-1) : m[0]; i += m[0].length; }
    else o += src[i++];
  }
  return o;
}
function setValue(src, name, value) {
  const bare = blank(src, true), m = new RegExp(`\\b(?:let\\s+(?:mut\\s+)?|const\\s+|static\\s+)${name}\\s*(?::[^=]*?)?=(?!=)\\s*`).exec(bare);
  if (!m) throw new CheckFail(`Keep a line near the top that starts let ${name} = so I can try other values.`);
  const from = m.index + m[0].length; let d = 0, to = from;
  for (; to < bare.length; to++) { const c = bare[to]; if ('([{'.includes(c)) d++; else if (')]}'.includes(c)) d--; else if (c === ';' && !d) break; }
  const old = src.slice(from, to).trim(), type = m[0].match(/:([^=]*)=/)?.[1].trim() || ''; value = String(value);
  // A plain value keeps what's round it, like the .to_string() of "Mia".to_string(). Anything longer is replaced.
  const text = old.match(/^((?:String::from\(\s*)?)"(?:\\[^]|[^"\\])*"((?:\s*\.\s*(?:to_string|to_owned|into)\(\)|\s*\))?)$/);
  const num = old.match(/^-?\d[\d_]*(\.\d[\d_]*|\.)?(_?(?:[iu](?:\d+|size)|f\d+))?$/);
  if (value[0] === '"') value = text ? text[1] + value + text[2] : type === 'String' || /^(String::|format!)|\.(to_string|to_uppercase|to_lowercase)\(\)$/.test(old) ? value + '.to_string()' : value;
  else if (/^-?[\d.]+$/.test(value)) value += ((num?.[1] || /^f\d+$/.test(type)) && !value.includes('.') ? '.0' : '') + (num?.[2] || '');
  else if (value[0] === '[' && (/^vec!/.test(old) || /^Vec\b/.test(type))) value = 'vec!' + value;
  return src.slice(0, from) + value + src.slice(to);
}

function files(src, main = '') {
  const all = blank(src, true) + main, use = Object.keys(parts).filter(k => k !== 'kit' && new RegExp(`\\b${k}\\b`).test(all) && !new RegExp(`\\bmod\\s+${k}\\b`).test(all));
  return {[FILE]: src, 'kit_root.rs': `${main ? '#![feature(rustc_attrs)]\n' : ''}include!("${FILE}");\n${main ? `#[rustc_main]\nfn kit_main() {\n${main}\n}\n` : ''}${use.map(k => parts[k]).join('')}${use.length ? parts.kit : ''}`};
}

/* ---------------------------------------------------------------- checking */

function checkStep(src, r, check, map) {
  const need = (ok, why) => { if (!ok) throw new CheckFail(why); };
  const start = (s, o, main) => new Run({seed: 7, world: map, ...o}).go(files(s, main));
  const settle = (x, what) => {
    if (x.waiting) throw new CheckFail(`I tried ${what || 'your program'} and it asked for more typing than I expected.`);
    if (x.error) throw new CheckFail(`I tried ${what || 'your program again'} and it stopped. ${x.error.help}`);
    if (!x.lines.length) x.out = '(nothing)\n';
    return x;
  };
  const code = blank(src, false), bare = blank(src, true);
  const env = {
    need, src, code, bare, out: r.out, lines: r.lines, world: r.world, segments: r.segments, closed: r.closed, headings: r.headings, events: r.events,
    numbers: t => (String(t).match(/(?<![\w)])-?\d+(?:\.\d+)?|\d+(?:\.\d+)?/g) || []).map(Number), // T-5 is 5, not -5
    // Runs the whole program again: with typed answers, in another world, or with other starting values.
    run: (...inputs) => settle(start(src, {inputs: inputs.map(String)}), inputs.length ? `typing ${inputs.join(', ')}` : ''),
    runWorld: world => start(src, {world}),
    withValues: (values, o = {}) => settle(start(Object.entries(values).reduce((s, [k, v]) => setValue(s, k, v), src), o), Object.entries(values).map(([k, v]) => `${k} = ${v}`).join(', ')),
    // Runs some Rust that uses the learner's functions instead of their main. `sig` says what is expected of them.
    test: (rust, sig = '', o = {}) => {
      // What this code prints is marked, so that a println! or dbg! in the learner's own function doesn't get in the way.
      const x = start(src, o, rust.replace(/println!\("/g, '$&\u00a6'));
      if (x.diags.some(d => d.level === 'error') && x.error && !x.panic) {
        const d = x.diags.find(d => d.level === 'error'), who = tick(d.message)[0];
        if (/^E0(425|433|412|422|432|531|574)$/.test(d.code?.code || '')) throw new CheckFail(`I can't find ${tick(d.message)[0]}. Check the name is exactly right.${sig ? ` I expected ${sig}` : ''}`);
        if (d.code?.code === 'E0599') throw new CheckFail(`I can't find ${who}. Check the name is exactly right.${sig ? ` I expected ${sig}` : ''}`);
        throw new CheckFail(sig ? `Your types are different from what I expected: ${sig}` : `I couldn't use your code. ${x.error.help}`);
      }
      if (x.error) throw new CheckFail(`I tried your code with other values and it stopped. ${x.error.raw || x.error.help}`);
      if (/println!\(/.test(rust)) x.out = x.out.split('\n').filter(l => l.includes('\u00a6')).map(l => l.slice(l.indexOf('\u00a6') + 1) + '\n').join('');
      return x;
    },
    has: re => re.test(bare),
  };
  try { new Function(...Object.keys(env), check)(...Object.values(env)); }
  catch (e) { return e instanceof CheckFail ? e.message : `Not quite yet. Something isn't what I expected. (${e.message})`; }
  return null;
}

return job => {
  const r = new Run({...job, live: true}).go(files(job.code));
  if (r.error && 'report' in r.error) { if (r.error.report) r.write('\n' + r.error.report + '\n'); delete r.error.report; r.push(); }
  const res = {waiting: r.waiting, error: r.error, events: r.events, out: r.out, checked: false, fail: null};
  if (r.waiting) needInput();
  else if (!r.error && job.check) { res.checked = true; res.fail = checkStep(job.code, r, job.check, job.world); }
  return res;
};
};
