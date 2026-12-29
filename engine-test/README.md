# Engine test

A page to try on a real iPad: can it run C, C++ and Rust with no connection? It is separate from Code Bench: its own folder, service worker and saved files. Delete this folder when the answer is known, or once the engines move into Code Bench.

Open `/engine-test/` on the iPad and follow the five steps.

- `checks.js`: the programs each engine must get right
- `app.js`: downloads, runs, results. A check that was cut off by the page closing is noted on the next visit.
- `rust-worker.js`: runs Rust. C and C++ bring their own `worker.js`.
- `build.py`: writes `files.json`, the list of files to save. Run it with no arguments after changing an engine file.

The page reloads between languages, because Safari's engine gives memory back only on a reload.

## Engines

| Folder | Source | Version | Licence |
|---|---|---|---|
| `engines/c`, `engines/cpp` | copied from `code-bench-src/packs/{c,cpp}/engine`, branch `c-cpp-packs`, commit 1cbf538. Built on npm `@yowasp/clang` | 22.0.0-git20695-13 | ISC (YoWASP), Apache 2.0 with LLVM exception, MIT (wasi-libc) |
| `engines/rust` | github.com/MuTsunTsai/miri-wasm | nightly-2026-11-13 | MIT or Apache 2.0, as the Rust project |
| `engines/shim` | npm `@bjorn3/browser_wasi_shim` | 0.4.2 | MIT or Apache 2.0 |

Licence texts are in each folder.
