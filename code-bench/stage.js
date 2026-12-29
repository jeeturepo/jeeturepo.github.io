// Draws robot worlds and turtle pictures from a list of events. Any language pack can use it.
const FACE = [[1, 0], [0, 1], [-1, 0], [0, -1]], TILE = {r: '#f0503c', b: '#2f6bff', g: '#25b26b'};

class Stage {
  constructor(canvas, {bare = false} = {}) {
    this.c = canvas; this.bare = bare; this.g = canvas.getContext('2d'); this.run = 0; this.kind = null;
    this.ro = new ResizeObserver(() => this.draw()); this.ro.observe(canvas);
  }
  close() { this.run++; this.ro.disconnect(); }
  map(text) {
    this.kind = 'robot'; this.text = text;
    const rows = text.replace(/^\n|\n$/g, '').split('\n'), w = Math.max(...rows.map(r => r.length));
    this.grid = rows.map(r => r.padEnd(w, '#')); this.bolts = new Set(); this.trail = [];
    this.grid.forEach((r, y) => [...r].forEach((ch, x) => {
      const d = '>v<^'.indexOf(ch);
      if (d >= 0) this.bot = {x, y, a: d * Math.PI / 2};
      if (ch === '*') this.bolts.add(x + ',' + y);
    }));
    this.trail = [[this.bot.x, this.bot.y]]; this.beam = this.bubble = null; this.shake = 0;
    this.c.style.aspectRatio = `${w} / ${rows.length}`;
    this.draw();
  }
  sheet() { this.kind = 'turtle'; this.ink = []; this.pets = {}; this.bg = '#fff'; this.c.style.aspectRatio = '4 / 3'; this.half = 160; this.draw(); }

  // Plays events. The first `skip` happen at once (already seen).
  async play(events, skip = 0) {
    const me = ++this.run, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.fast = still;
    if (events.some(e => e[0] === 't' || e[0] === 'line' || e[0] === 'bg')) {
      this.sheet();
      let m = 150;
      for (const e of events) for (const v of e[0] === 'line' ? e.slice(1, 5) : e[0] === 'fill' ? e[1].flat() : e[0] === 'text' || e[0] === 'dot' ? e.slice(1, 3) : []) m = Math.max(m, Math.abs(v) + 12);
      this.half = m;
      const step = Math.max(1, Math.ceil(events.length / 240));
      for (let i = 0; i < events.length; i++) {
        this.turtle(events[i]);
        if (i % step === 0 && i >= skip && !this.fast) { this.draw(); await this.frame(); if (me !== this.run) return; }
      }
      return this.draw();
    }
    const speed = Math.max(1, (events.length - skip) / 70);
    for (let i = 0; i < events.length; i++) {
      await this.robot(events[i], i < skip, speed, me);
      if (me !== this.run) return;
    }
    this.draw();
  }
  finish() { this.fast = true; }
  frame() { return new Promise(r => requestAnimationFrame(r)); }
  async tween(ms, fn, me) {
    const t0 = performance.now();
    for (let k = 0; k < 1;) { k = this.fast ? 1 : Math.min(1, (performance.now() - t0) / ms); fn(k); if (k < 1 || !this.fast) { this.draw(); await this.frame(); } if (me !== this.run) return; }
  }
  async robot(e, now, speed, me) {
    if (e[0] === 'map') return this.map(e[1]);
    const go = (ms, fn) => now ? fn(1) : this.tween(ms / speed, fn, me), b = this.bot;
    if (e[0] === 'go') { const {x, y} = b; await go(200, k => { b.x = x + (e[1] - x) * k; b.y = y + (e[2] - y) * k; }); this.trail.push([e[1], e[2]]); }
    else if (e[0] === 'turn') { const a = b.a; await go(170, k => { b.a = a + e[1] * Math.PI / 2 * k; }); }
    else if (e[0] === 'look') { this.beam = e[1]; await go(110, () => {}); this.beam = null; }
    else if (e[0] === 'pick') this.bolts.delete(e[1] + ',' + e[2]);
    else if (e[0] === 'say') { this.bubble = e[1]; await go(900 * Math.min(speed, 2), () => {}); this.bubble = null; }
    else if (e[0] === 'crash') { await go(380 * speed, k => { this.shake = Math.sin(k * 25) * (1 - k); }); this.shake = 0; }
  }
  turtle(e) {
    if (e[0] === 'bg') this.bg = e[1];
    else if (e[0] === 'clear') this.ink = [];
    else if (e[0] === 't') this.pets[e[1]] = {x: e[2], y: e[3], h: e[4], on: e[5], c: e[6]};
    else { this.ink.push(e); if (e[0] === 'line') { const p = this.pets[e[7]]; if (p) Object.assign(p, {x: e[3], y: e[4], h: e[8]}); } }
  }
  draw() {
    if (!this.kind || !this.c.clientWidth) return;
    const r = Math.min(3, devicePixelRatio || 1), W = this.c.clientWidth, H = this.c.clientHeight, g = this.g;
    if (this.c.width !== Math.round(W * r) || this.c.height !== Math.round(H * r)) { this.c.width = Math.round(W * r); this.c.height = Math.round(H * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    this.kind === 'robot' ? this.drawRobot(g, W, H) : this.drawTurtle(g, W, H);
  }
  drawTurtle(g, W, H) {
    g.fillStyle = this.bg; g.fillRect(0, 0, W, H);
    const s = Math.min(W, H) / 2 / this.half, X = x => W / 2 + x * s, Y = y => H / 2 - y * s;
    g.lineCap = g.lineJoin = 'round';
    const pet = (x, y, h, c) => {
      g.save(); g.translate(X(x), Y(y)); g.rotate(-h * Math.PI / 180); g.fillStyle = c; g.strokeStyle = '#fff'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(11, 0); g.lineTo(-7, 7); g.lineTo(-3, 0); g.lineTo(-7, -7); g.closePath(); g.fill(); g.stroke(); g.restore();
    };
    for (const e of this.ink) {
      if (e[0] === 'line') { g.strokeStyle = e[5]; g.lineWidth = Math.max(.7, e[6] * Math.max(s, .6)); g.beginPath(); g.moveTo(X(e[1]), Y(e[2])); g.lineTo(X(e[3]), Y(e[4])); g.stroke(); }
      else if (e[0] === 'fill') { g.fillStyle = e[2]; g.beginPath(); e[1].forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1]))); g.closePath(); g.fill(); }
      else if (e[0] === 'dot') { g.fillStyle = e[4]; g.beginPath(); g.arc(X(e[1]), Y(e[2]), e[3] / 2 * s, 0, 7); g.fill(); }
      else if (e[0] === 'text') { g.fillStyle = e[4]; g.textAlign = e[5]; g.font = `${e[6] * Math.max(s, .8)}px Lexend, sans-serif`; g.fillText(e[3], X(e[1]), Y(e[2])); }
      else if (e[0] === 'stamp') pet(e[1], e[2], e[3], e[4]);
    }
    for (const p of Object.values(this.pets)) if (p.on) pet(p.x, p.y, p.h, p.c);
  }
  drawRobot(g, W, H) {
    const rows = this.grid.length, cols = this.grid[0].length, s = Math.min(W / cols, H / rows), ox = (W - s * cols) / 2, oy = (H - s * rows) / 2;
    g.save(); g.translate(ox, oy);
    const box = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    if (!this.bare) { g.fillStyle = '#13235a'; box(0, 0, s * cols, s * rows, s * .2); g.fill(); }
    this.grid.forEach((row, y) => [...row].forEach((ch, x) => {
      if (ch === '#') return;
      g.fillStyle = this.bare ? 'rgba(255,255,255,.14)' : '#eef2ff'; box(x * s + 1, y * s + 1, s - 2, s - 2, s * .1); g.fill();
      if (TILE[ch]) { g.fillStyle = TILE[ch]; box(x * s + s * .1, y * s + s * .1, s * .8, s * .8, s * .12); g.fill(); }
      if (ch === 'G') {
        g.fillStyle = '#13235a'; g.fillRect(x * s + s * .28, y * s + s * .16, s * .07, s * .7);
        g.fillStyle = '#ff5a36'; g.beginPath(); g.moveTo(x * s + s * .35, y * s + s * .16); g.lineTo(x * s + s * .8, y * s + s * .32); g.lineTo(x * s + s * .35, y * s + s * .5); g.fill();
      }
    }));
    for (const b of this.bolts) {
      const [x, y] = b.split(',').map(Number), cx = (x + .5) * s, cy = (y + .5) * s;
      g.beginPath(); for (let i = 0; i < 6; i++) g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(i * Math.PI / 3) * s * .25, cy + Math.sin(i * Math.PI / 3) * s * .25); g.closePath();
      g.moveTo(cx + s * .1, cy); g.arc(cx, cy, s * .1, 0, 7, true); g.fillStyle = '#8a94ad'; g.fill('evenodd');
    }
    g.strokeStyle = this.bare ? 'rgba(255,255,255,.55)' : '#9db4ff'; g.lineWidth = s * .08; g.lineCap = g.lineJoin = 'round'; g.setLineDash([s * .02, s * .2]);
    g.beginPath(); this.trail.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo']((x + .5) * s, (y + .5) * s)); g.lineTo((this.bot.x + .5) * s, (this.bot.y + .5) * s); g.stroke(); g.setLineDash([]);
    g.translate((this.bot.x + .5 + this.shake * .12) * s, (this.bot.y + .5) * s); g.rotate(this.bot.a);
    if (this.beam !== null) { g.fillStyle = 'rgba(255,90,54,.35)'; g.fillRect(s * .3, -s * .05, Math.max(.15, this.beam) * s, s * .1); }
    g.fillStyle = '#13235a'; for (const y of [-.4, .26]) { box(-s * .28, y * s, s * .5, s * .14, s * .05); g.fill(); }
    g.fillStyle = '#e0a800'; box(-s * .32, -s * .28, s * .64, s * .56, s * .14); g.fill();
    g.fillStyle = '#ffd23f'; box(-s * .32, -s * .28, s * .6, s * .5, s * .14); g.fill();
    for (const y of [-.13, .13]) { g.fillStyle = '#fff'; g.beginPath(); g.arc(s * .14, y * s, s * .1, 0, 7); g.fill(); g.fillStyle = '#13235a'; g.beginPath(); g.arc(s * .18, y * s, s * .05, 0, 7); g.fill(); }
    g.restore();
    if (this.bubble) {
      g.font = '600 15px Lexend, sans-serif'; const w = g.measureText(this.bubble).width + 20;
      const x = Math.max(4, Math.min(W - w - 4, ox + (this.bot.x + .5) * s - w / 2)), y = Math.max(4, oy + this.bot.y * s - 34);
      g.fillStyle = '#fff'; g.strokeStyle = '#13235a'; g.lineWidth = 2; g.beginPath(); g.roundRect(x, y, w, 30, 10); g.fill(); g.stroke(); g.fillStyle = '#13235a'; g.textAlign = 'left'; g.fillText(this.bubble, x + 10, y + 20);
    }
  }
}
