// The AI built into Chrome on some computers (Gemini Nano, https://developer.chrome.com/docs/ai/prompt-api).
// Everything that can go wrong comes back as one plain sentence about what happened and one about what to do.
{
const TALK = {expectedInputs: [{type: 'text', languages: ['en']}], expectedOutputs: [{type: 'text', languages: ['en']}]};
const phone = () => /iPhone|iPad|Android/.test(navigator.userAgent) || /Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1;
const SAY = {
  phone: ["Chrome's AI doesn't work on phones or tablets.", 'Open this page in Chrome on a computer.'],
  browser: ["This browser doesn't have the AI.", 'Open this page in Google Chrome on a Windows, Mac or Linux computer. If this is Chrome, update it: open the menu with three dots, then Help, then About Google Chrome.'],
  unable: ["Chrome says this computer can't run its AI right now.", `Chrome doesn't say why, so check these:\n- The disk has at least 22 GB free.\n- The computer has 16 GB of memory and 4 processor cores, or a graphics card with more than 4 GB.\n- On-device AI is on in Chrome's settings.\nThen restart Chrome and check again.`],
  offline: ['The AI has to be downloaded first, and there is no internet.', 'Connect to Wi-Fi, then try again. After the download it works offline.'],
  download: ["The download didn't finish.", `Check that you're on Wi-Fi with no data limit, and that at least 22 GB is free on the disk. Then try again.`],
  stuck: ['The download has stopped moving.', 'Check the internet and that at least 22 GB is free on the disk. You can keep waiting, or stop and try again.'],
  unpack: ['Still getting it ready.', 'It has been downloaded, and this step can take several minutes. Keep this tab open.'],
  silent: ["Chrome isn't answering.", 'Restart Chrome, then open this page again.'],
  start: ["The AI is here, but it couldn't start.", 'Close other big programs and tabs, restart Chrome and try again.'],
  tap: ['Chrome wants a fresh click before it starts the AI.', 'Press the button again.'],
  long: ["That's too long for this small AI.", 'Ask something shorter, or use less code.'],
  refused: ["The AI wouldn't answer that.", 'Ask it another way.'],
  lost: ['The AI stopped in the middle.', 'Ask again. If it keeps happening, restart Chrome.'],
  slow: ['The AI is taking very long.', 'You can keep waiting, or press Stop and ask something shorter.'],
};
const problem = (kind, e) => Object.assign(new Error(SAY[kind][0]), {kind, say: SAY[kind][0], todo: SAY[kind][1], raw: e ? `${e.name || 'Error'}: ${e.message || e}` : ''});
window.Nano = {
  SAY,
  // 'ready', 'download' (allowed after a click), or a problem
  async look() {
    if (phone()) throw problem('phone');
    if (!('LanguageModel' in window)) throw problem('browser');
    let is, timer; try { is = await Promise.race([LanguageModel.availability(TALK), new Promise(f => { timer = setTimeout(() => f('silent'), 20e3); })]); } catch (e) { throw problem('unable', e); } finally { clearTimeout(timer); }
    if (is === 'silent') throw problem('silent');
    if (is === 'unavailable') throw problem('unable');
    return is === 'available' ? 'ready' : 'download';
  },
  // Call it straight from a click: Chrome allows the download only then. onload gets 0 to 1. onstuck is called when nothing has moved for 90 seconds
  async start(system, {signal, onload, onstuck} = {}) {
    const here = this.state === 'ready'; let timer, at = 0;
    const tick = () => { clearTimeout(timer); timer = setTimeout(() => onstuck?.(problem(here ? 'slow' : at >= 1 ? 'unpack' : navigator.onLine ? 'stuck' : 'offline')), 90e3); };
    if (!here && !navigator.onLine) throw problem('offline');
    tick();
    try {
      return await LanguageModel.create({...TALK, signal, initialPrompts: [{role: 'system', content: system}],
        monitor(m) { m.addEventListener('downloadprogress', e => { if (e.loaded !== at) { at = e.loaded; tick(); } onload?.(e.loaded); }); }});
    } catch (e) {
      if (signal?.aborted) throw e;
      throw problem(e.name === 'QuotaExceededError' ? 'long' : e.name === 'NotAllowedError' && !navigator.userActivation?.isActive ? 'tap' : e.name === 'NotSupportedError' || e.name === 'NotAllowedError' ? 'unable' : here || at >= 1 ? 'start' : navigator.onLine ? 'download' : 'offline', e);
    } finally { clearTimeout(timer); }
  },
  async ask(session, text, {signal, ontext, onslow} = {}) {
    let all = '', timer; const watch = () => { clearTimeout(timer); timer = setTimeout(() => onslow?.(problem('slow')), 60e3); }; watch(); // again after every word, so a stall in the middle is noticed too
    try {
      const r = session.promptStreaming(text, {signal}).getReader();
      for (;;) { const {done, value} = await r.read(); if (done) break; watch(); all += value; ontext?.(all); }
      if (!all.trim()) throw problem('refused');
      return all;
    } catch (e) {
      if (signal?.aborted || e.kind) throw e;
      throw problem(e.name === 'QuotaExceededError' ? 'long' : e.name === 'NotReadableError' || e.name === 'NotSupportedError' ? 'refused' : 'lost', e);
    } finally { clearTimeout(timer); }
  },
};
}
