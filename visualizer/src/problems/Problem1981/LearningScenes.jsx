// Scenes for the guided story. Text scenes use the authored narration; implementation scenes show the trace state for each beat.
import { edgeExamples, summarize } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Rows({ mat }) {
  return <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, justifyItems: 'center' }}>
    {mat.map((values, r) => <li key={r} style={chip}>Row {r}: {values.join(' · ')}</li>)}
  </ul>;
}

function SumsExample({ example }) {
  const { sums, result } = summarize(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Rows mat={example.mat} />
    <div aria-label="Reachable totals" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sums.map(total => <span key={total} style={chip}>{total}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Target ${example.target}: smallest distance ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the reachable totals after this frame.
function StepState({ step }) {
  const { sums = [], target, row } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {row !== undefined && row !== null && row >= 0 && <small>after row {row}</small>}
    <div aria-label="Reachable totals" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sums.map(total => <span key={total} style={{ ...chip, background: Math.abs(total - target) === 0 ? 'var(--primary-glow)' : 'var(--surface2)' }}>{total}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a matrix of rows and a target. Output: the smallest absolute difference.</p>
    {run?.input && <Rows mat={run.input.mat} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'edge-all-above') return <SumsExample example={edgeExamples.allAbove} />;
  if (id === 'edge-all-below') return <SumsExample example={edgeExamples.allBelow} />;
  if (id === 'edge-duplicate-values') return <SumsExample example={edgeExamples.duplicates} />;
  if (id === 'distance-rule' || id === 'reachable-only') return <SumsExample example={edgeExamples.exact} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
