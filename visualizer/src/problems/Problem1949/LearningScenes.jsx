// Scenes for the guided story. Edge scenes show their authored input; implementation scenes show the frame's rows.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeSceneExample } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function PairList({ pairs }) {
  return <div aria-label="Friendships" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {pairs.map(([a, b]) => <span key={`${a}-${b}`} style={chip}>[{a}, {b}]</span>)}
  </div>;
}

function Answer({ friendship }) {
  const { result } = buildTrace({ friendship });
  return <output aria-label="Answer for this example">{result.length
    ? result.map(([a, b, c]) => `[${a}, ${b}] with ${c} common`).join('; ')
    : 'Answer: empty'}</output>;
}

// Join beat: each stored pair with the friends its two friend sets share.
function CommonLists({ lists }) {
  return <div aria-label="Common friends per pair" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {lists.map(({ a, b, common }) => <div key={`${a}-${b}`} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <span style={chip}>[{a}, {b}]</span>
      <span aria-hidden="true">shares</span>
      {common.length ? common.map(f => <span key={f} style={{ ...chip, borderColor: 'var(--accent, currentColor)' }}>{f}</span>) : <em>none</em>}
      <strong>= {common.length}</strong>
    </div>)}
  </div>;
}

// Implementation beat: the rows the frame produced, with its message.
function StepRows({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.commonLists && <CommonLists lists={step.commonLists} />}
    <table aria-label={`Rows after ${step.phase}`} style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{step.cols.map(c => <th key={c} style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>{c}</th>)}</tr></thead>
      <tbody>
        {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
        {step.rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={{ padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' }}>{String(v)}</td>)}</tr>)}
      </tbody>
    </table>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepRows step={beat.step} />;
  if (edgeSceneExample[id] !== undefined) {
    const key = edgeSceneExample[id];
    if (key === null) return <p role="note">The parser rejects an empty friendship list before the trace starts.</p>;
    return <>
      <PairList pairs={edgeExamples[key]} />
      <Answer friendship={edgeExamples[key]} />
    </>;
  }
  if ((id === 'input-output' || id === 'expected-answer') && run?.input) return <>
    <PairList pairs={run.input.friendship} />
    <Answer friendship={run.input.friendship} />
  </>;
  return null;
}
