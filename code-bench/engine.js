// Talks to a language pack's worker. See ADDING_A_LANGUAGE.md for the messages.
class Engine {
  constructor(pack) { this.url = `packs/${pack.id}/worker.js`; this.n = 0; this.state = 'loading'; this.onstate = () => {}; this.start(); }
  set(s, why) { this.state = s; this.why = why; this.onstate(s); }
  start() {
    this.set('loading');
    const w = this.worker = new Worker(this.url);
    w.onmessage = ({data: m}) => {
      if (w !== this.worker) return;
      if (m.t === 'ready') this.set('ready');
      else if (m.t === 'broken') { this.set('broken', m.text); this.finish({broken: true}); }
      else if (m.t === 'out') this.job?.onout(m.text);
      else if (m.t === 'need') this.stuck = setTimeout(() => this.restart({waiting: true, events: [], out: ''}), 1500);
      else if (m.t === 'done' && m.id === this.job?.id) this.finish(m.res);
    };
    w.onerror = e => { if (w === this.worker) { this.set('broken', e.message || 'The engine could not start.'); this.finish({broken: true}); } };
  }
  close() { const w = this.worker; this.worker = null; w.terminate(); this.job = null; clearTimeout(this.stuck); }
  finish(res) { clearTimeout(this.stuck); const j = this.job; this.job = null; j?.resolve(res); }
  restart(res) { this.worker.terminate(); this.start(); this.finish(res); }
  stop() { if (this.job) this.restart({stopped: true, events: []}); }
  run(job, onout) {
    if (this.job) this.stop();
    if (this.state === 'broken') this.start();
    return new Promise(resolve => {
      const id = ++this.n;
      this.job = {id, onout, resolve};
      this.worker.postMessage({...job, id});
    });
  }
}
