// Checks and runs TypeScript away from the page, so a runaway loop can always be stopped.
try {
  importScripts('acorn.js', 'runner.js', 'typescript.js', 'lib.js', 'kit-types.js', 'compiler.js');
  const post = postMessage.bind(self), engine = kit;
  engine.useHost({emit: text => post({t: 'out', text}), need: () => post({t: 'need'})});
  addEventListener('unhandledrejection', e => { e.preventDefault(); engine.rejected(e.reason); });
  let queue = Promise.resolve();
  addEventListener('message', ({data}) => {
    queue = queue.then(() => engine.runLive(data)).then(res => post({t: 'done', id: data.id, res}), e => post({t: 'broken', text: String(e && e.message || e)}));
  });
  engine.hideWorkerNames([]);
  post({t: 'ready'});
} catch (e) { postMessage({t: 'broken', text: String(e && e.message || e)}); }
