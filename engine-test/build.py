#!/usr/bin/env python3
"""Write files.json: hash and size of every file the page saves offline. Run after changing any file.

To repack Rust: build.py --rust DIR, where DIR holds manifest.json and the assets of a miri-wasm release.
The C and C++ engines are copied from code-bench-src/packs/{c,cpp}/engine as they are.
"""
import argparse, gzip, hashlib, json, os, subprocess
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
a = argparse.ArgumentParser()
a.add_argument('--rust')
a = a.parse_args()
OUT = lambda *p: os.path.join(HERE, 'engines', *p)

def pack(raw, *path):
    with open(OUT(*path) + '.gz.bin', 'wb') as f:
        f.write(gzip.compress(raw, 9, mtime=0))

if a.rust:
    man = json.load(open(os.path.join(a.rust, 'manifest.json')))
    def one(f):
        path = os.path.join(a.rust, os.path.basename(f['path']))
        if hashlib.sha256(open(path, 'rb').read()).hexdigest() != f['sha256']:
            raise SystemExit(f['path'] + ' does not match the release manifest')
        js = "process.stdout.write(require('zlib').brotliDecompressSync(require('fs').readFileSync(process.argv[1])))"
        pack(subprocess.run(['node', '-e', js, path], capture_output=True, check=True).stdout, 'rust', os.path.basename(f['name']))
    with ThreadPoolExecutor(4) as ex:
        list(ex.map(one, man['files']))

def entry(rel):
    b = open(os.path.join(HERE, rel), 'rb').read()
    return [rel, hashlib.sha256(b).hexdigest()[:16], len(b)]
def tree(d):
    return [entry(f'engines/{d}/{n}') for n in sorted(os.listdir(OUT(d))) if not n.startswith('LICENSE')]
files = {'c': tree('c'), 'cpp': tree('cpp'), 'rust': tree('rust') + tree('shim') + [entry('rust-worker.js')]}
with open(os.path.join(HERE, 'files.json'), 'w') as f:
    json.dump(files, f, separators=(',', ':'))
for k, v in files.items():
    print(k, len(v), 'files', round(sum(x[2] for x in v) / 1e6, 1), 'MB, largest', round(max(x[2] for x in v) / 1e6, 1), 'MB')
