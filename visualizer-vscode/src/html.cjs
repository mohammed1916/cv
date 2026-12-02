const {randomBytes} = require('node:crypto');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function html({source, script, styles, base}) {
  const nonce = randomBytes(24).toString('base64');
  // The existing viz runtime compiles user JavaScript in a disposable blob worker.
  // unsafe-eval is required by that runtime; inline scripts remain nonce-gated.
  const csp = `default-src 'none'; script-src 'nonce-${nonce}' ${source} 'unsafe-eval'; style-src ${source} 'unsafe-inline'; img-src ${source} data:; font-src ${source}; connect-src ${source}; worker-src blob:;`;
  return `<!doctype html><html><head><meta charset="UTF-8"><meta http-equiv="Content-Security-Policy" content="${escape(csp)}"><base href="${escape(base)}"><meta name="viewport" content="width=device-width,initial-scale=1">${styles.map(uri=>`<link rel="stylesheet" href="${escape(uri)}">`).join('')}<title>Visualizer</title></head><body><div id="root"></div><script nonce="${nonce}" type="module" src="${escape(script)}"></script></body></html>`;
}
module.exports = {html};
