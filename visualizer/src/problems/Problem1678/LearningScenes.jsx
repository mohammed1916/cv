// Scenes for the guided story. Pictures come from the same run the walkthrough uses, or from the authored edge inputs.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeSceneExample, tokenize } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const MEANING = { G: 'G', '()': 'o', '(al)': 'al' };
const chip = (tone) => ({
  display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 44, padding: '4px 8px',
  fontFamily: 'monospace', border: `1px solid ${tone ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 6,
  background: tone ? 'color-mix(in srgb, var(--primary) 22%, transparent)' : 'var(--surface2)', color: 'var(--text)',
});

// Each token with the text it produces. The highlighted index marks the token under the cursor.
function TokenStrip({ command, highlight = -1 }) {
  const tokens = tokenize(command);
  return <div aria-label="Command tokens" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {tokens.map((token, k) => <span key={k} style={chip(k === highlight)}>
      <span>{token}</span><small>→ {MEANING[token]}</small>
    </span>)}
  </div>;
}

function TokenMeanings() {
  return <table className="guided-table">
    <thead><tr><th>Token</th><th>Output</th></tr></thead>
    <tbody>{Object.entries(MEANING).map(([token, out]) => <tr key={token}><td><code>{token}</code></td><td><code>{out}</code></td></tr>)}</tbody>
  </table>;
}

// Trace beat: the cursor, the token it starts, and the output so far.
function TraceState({ run, step }) {
  const { index = 0, output = '', token = null } = step?.snapshot ?? {};
  const tokens = tokenize(run.input);
  let pos = 0;
  const starts = tokens.map(t => { const s = pos; pos += t.length; return s; });
  const current = token ? starts.findIndex((s, k) => s === index && tokens[k] === token) : -1;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <TokenStrip command={run.input} highlight={current} />
    <p>Position <code>{index}</code> of {run.input.length}</p>
    <p>Current token: <code>{token ?? '-'}</code></p>
    <output aria-label="Output so far" style={{ fontFamily: 'monospace' }}>{output || '(empty)'}</output>
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  const step = beat?.step ?? run?.frames?.[0];

  if (id === 'input-format') return <><p>An example command, split into its tokens:</p><TokenStrip command={run.input} /></>;
  if (id === 'output-format') return <><p>The answer for this command:</p><output aria-label="Answer" style={{ fontFamily: 'monospace' }}>{run.result || '(empty)'}</output></>;
  if (id === 'token-meanings') return <TokenMeanings />;
  if (id === 'whole-tokens') return <><p>Opening brackets are read as part of a two- or four-character token.</p><TokenStrip command="()G(al)" /></>;
  if (id === 'order-kept') return <TokenStrip command={run.input} />;
  if (id === 'one-pass') return <><p>Each character is visited once: the cursor moves by 1, 2 or 4.</p><TokenStrip command={run.input} /></>;
  if (id === 'length-cap') return <p>Up to 100 characters are accepted. The visualizer rejects anything longer.</p>;
  if (id in edgeSceneExample) {
    const example = edgeExamples[edgeSceneExample[id]];
    return <><TokenStrip command={example} /><output aria-label="Answer for this example" style={{ fontFamily: 'monospace' }}>{`Output: ${buildTrace(example).result}`}</output></>;
  }
  if (id === 'edge-empty-rejected') return <output role="status">The empty string is rejected: a command needs at least one token.</output>;
  if (id === 'idea-read-by-position') return <TokenStrip command={run.input} highlight={0} />;
  if (id === 'idea-lookahead') return <TokenStrip command="()G(al)" highlight={0} />;
  if (id === 'idea-advance-by-length') return <><TokenStrip command="G()(al)" /><p>Lengths: 1, 2, 4.</p></>;
  if (id === 'alt-global-replace') return <><code>command.replaceAll(&quot;()&quot;, &quot;o&quot;).replaceAll(&quot;(al)&quot;, &quot;al&quot;)</code><output aria-label="Replace result" style={{ fontFamily: 'monospace' }}>{`Output: ${run.input.replaceAll('()', 'o').replaceAll('(al)', 'al')}`}</output></>;
  if (id === 'alt-token-map') return <><TokenStrip command={run.input} /><TokenMeanings /></>;
  if (id === 'alt-character-state') return <p>Each state records whether an opening bracket is waiting for the character that decides its token.</p>;
  if (id === 'chosen-scan') return <p>One cursor, one pass, and the output built as the cursor moves.</p>;
  if (id.startsWith('phase-')) return step ? <TraceState run={run} step={step} /> : <p>Nothing to show for this step.</p>;
  return <TokenStrip command={run.input} />;
}
