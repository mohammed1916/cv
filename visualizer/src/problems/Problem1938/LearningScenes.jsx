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

// Trace beat: the root path and the answers after this operation.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Root path labels">
      {step.path.length ? step.path.map((v, i) => <span key={i} style={{ ...chip, background: v === step.node ? 'var(--primary)' : chip.background }}>{v}</span>) : <em>empty path</em>}
    </div>
    {step.query && <output aria-label="Best XOR">{`Query ${step.query[0]} with value ${step.query[1]} → best XOR ${step.pick}`}</output>}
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
