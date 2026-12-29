// Rust: Miri checks the program like the real compiler, then runs it step by step.
// Speaks the same messages as the Code Bench workers: {id, code, inputs} in, {t:'done', id, res} out.
import {ConsoleStdout, Directory, File, OpenFile, PreopenDirectory, WASI} from './engines/shim/index.js';

const TARGET = 'x86_64-unknown-linux-gnu', LIMIT_MS = 5000, MAX_OUT = 30000;
const flags = ['-Cpanic=abort', '-Zmiri-ignore-leaks', '-Zmiri-disable-isolation', '-Zmiri-permissive-provenance',
  '-Zmiri-preemption-rate=0', '-Zmiri-disable-alignment-check', '-Zmiri-disable-data-race-detector',
  '-Zmiri-disable-stacked-borrows', '-Zmiri-disable-validation',
  // A regular message while the program runs: the moment to stop a never-ending loop.
  // Safari does not stop a busy worker from outside.
  '-Zmiri-report-progress=200000', '--color=never'];
class Stop extends Error {}

async function load() {
  const files = (await (await fetch('files.json')).json()).rust.map(f => f[0]).filter(f => f.endsWith('.gz.bin'));
  const libs = new Map();
  let module;
  for (const f of files) {
    const r = await fetch(f);
    if (!r.ok) throw new Error(`${f} ${r.status}`);
    const bytes = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const name = f.split('/').pop().replace('.gz.bin', '');
    if (name === 'miri.wasm') module = await WebAssembly.compile(bytes);
    else libs.set(name, new File(new Uint8Array(bytes), {readonly: true}));
  }
  return {module, libs};
}
const dir = (name, inside) => new Directory(new Map([[name, inside]]));
const encode = s => new TextEncoder().encode(s);

async function run({module, libs}, code, inputs) {
  let out = '', err = '', started = 0;
  const outText = new TextDecoder(), errText = new TextDecoder();
  const onOut = b => {
    out += outText.decode(b, {stream: true});
    if (out.length > MAX_OUT) throw new Stop('too much printing');
  };
  const onErr = b => {
    const s = errText.decode(b, {stream: true});
    if (err.length < MAX_OUT) err += s;
    if (s.includes('progress report')) {
      started ||= performance.now();
      if (performance.now() - started > LIMIT_MS) throw new Stop('time limit');
    }
  };
  const wasi = new WASI(['miri', '--sysroot', '/sysroot', 'main.rs', '--target', TARGET, '--edition', '2024', ...flags],
    ['RUST_BACKTRACE=0', 'RUSTC_ICE=0'], [
      new OpenFile(new File(encode(inputs.map(l => l + '\n').join('')))),
      new ConsoleStdout(onOut), new ConsoleStdout(onErr),
      new PreopenDirectory('/tmp', new Map()),
      new PreopenDirectory('/sysroot', new Map([['lib', dir('rustlib', dir(TARGET, dir('lib', new Directory(libs))))]])),
      new PreopenDirectory('/', new Map([['main.rs', new File(encode(code))]])),
    ], {debug: false});
  const instance = await WebAssembly.instantiate(module, {wasi_snapshot_preview1: wasi.wasiImport});
  let exit = null, crash = '';
  try { exit = wasi.start(instance); } catch (e) { crash = String(e.message || e); if (e instanceof Stop) return {out, error: {line: null, raw: crash}}; }
  if (exit === 0) return {out, error: null};
  // Miri crashes on purpose after a compile error, so the message is what counts.
  const at = err.match(/panicked at main\.rs:(\d+)/) || err.match(/^error[^\n]*\n *--> main\.rs:(\d+)/m);
  const raw = err.match(/panicked at [^\n]*\n([^\n]*)/) || err.match(/^(error[^\n]*)/m);
  return {out, error: {line: at ? +at[1] : null, raw: raw ? raw[1] : crash || `exit code ${exit}`}};
}

const ready = load();
ready.then(() => postMessage({t: 'ready'}), e => postMessage({t: 'broken', text: String(e && e.message || e)}));
onmessage = async ({data}) => {
  try { postMessage({t: 'done', id: data.id, res: await run(await ready, data.code, data.inputs || [])}); }
  catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
};
