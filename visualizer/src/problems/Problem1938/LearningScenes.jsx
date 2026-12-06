// Scenes for the guided story. Edge scenes show a fixed authored example; implementation scenes show the trace frame.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeScenes } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A small tree listing: each node with its parent, and each query with its answer.
function ExampleTable({ input }) {
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Parent array">
      {input.parents.map((p, i) => <span key={i} style={chip}>node {i} ← {p}</span>)}
    </div>
    <table aria-label="Queries and answers" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>Query</th><th>Answer</th></tr></thead>
      <tbody>{input.queries.map((q, i) => <tr key={i}><td>node {q[0]}, value {q[1]}</td><td>{result[i]}</td></tr>)}</tbody>
    </table>
  </div>;
}

// Six-bit view of a value, most significant bit first, matching the trie depth in algorithm.js.
const bits = x => x.toString(2).padStart(6, '0');
const bitCell = { fontFamily: 'monospace', width: 22, textAlign: 'center', padding: '2px 0', border: '1px solid var(--border)' };

// Trace beat: the root path as labels in binary, with the query bit comparison when a query runs.
function FrameState({ step }) {
  const { path, node, query, pick } = step;
  const qv = query ? query[1] : null;
  const xorVal = qv !== null && pick !== null ? qv ^ pick : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Root path labels">
      {path.length ? path.map((v, i) => <span key={i} style={{ ...chip, background: v === node ? 'var(--primary)' : chip.background }}>{v} = {bits(v)}</span>) : <em>empty path</em>}
    </div>
    {query && <table aria-label="Query bit comparison" style={{ borderCollapse: 'collapse' }}>
      <tbody>
        <tr><th>value {qv}</th>{bits(qv).split('').map((b, i) => <td key={i} style={bitCell}>{b}</td>)}</tr>
        <tr><th>pick {pick}</th>{bits(pick).split('').map((b, i) => <td key={i} style={bitCell}>{b}</td>)}</tr>
        <tr><th>XOR {xorVal}</th>{bits(xorVal).split('').map((b, i) => <td key={i} style={bitCell}>{b}</td>)}</tr>
      </tbody>
    </table>}
    {query && <output aria-label="Best XOR">{`Query ${query[0]} with value ${qv} → best XOR ${pick}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <FrameState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with <code>parents</code> and <code>queries</code>. Output: one number per query.</p>
    {run && <ExampleTable input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    {run && <output aria-label="Expected answer">{run.result.join(', ')}</output>}
  </>;
  if (id === 'path-rule') return <>
    <p>Only the labels on the root path of the queried node are candidates.</p>
    <ExampleTable input={edgeExamples.siblings} />
  </>;
  if (edgeScenes[id]) return <>
    <p>{edgeScenes[id].text}</p>
    <ExampleTable input={edgeExamples[edgeScenes[id].example]} />
  </>;
  return null;
}
