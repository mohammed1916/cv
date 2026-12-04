// Guided scenes for Problem 1936. Each edge case has its own scene; implementation scenes draw from trace frames.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The climbs of one example, each marked with the rungs it needs.
function ClimbRow({ example }) {
  const { frames, result } = buildTrace(example);
  const climbs = frames.filter(frame => frame.phase === 'climb');
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {climbs.map(frame => <span key={frame.to} style={chip}>{frame.from} → {frame.to}: gap {frame.gap}{frame.need ? `, add ${frame.need}` : ', ok'}</span>)}
    </div>
    <output aria-label="Rungs to add">{`Limit ${example.dist}. Rungs to add: ${result}.`}</output>
  </div>;
}

// The current implementation operation: the climb it checks and the running total.
function ClimbState({ step }) {
  if (step.phase === 'done') return <output aria-label="Result">{`Total rungs to add: ${step.added}`}</output>;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip} aria-label="Current climb">{step.from} → {step.to} (gap {step.gap}, limit {step.dist})</span>
    <output aria-label="Rungs added">{`Added in this climb: ${step.need}. Running total: ${step.added}.`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <ClimbState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: rung heights, strictly increasing, and a distance limit. Output: the number of rungs to add.</p>
    {run && <ClimbRow example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{String(run.result)}</output>}
  </>;
  if (id === 'edge-single-rung') return <ClimbRow example={edgeExamples.single} />;
  if (id === 'edge-first-rung-far') return <ClimbRow example={edgeExamples.far} />;
  if (id === 'edge-exact-multiple') return <ClimbRow example={edgeExamples.exact} />;
  if (id === 'edge-not-multiple') return <ClimbRow example={edgeExamples.uneven} />;
  if (id === 'edge-gap-equals-dist') return <ClimbRow example={edgeExamples.boundary} />;
  if (id === 'edge-gap-one-over') return <ClimbRow example={edgeExamples.boundary} />;
  if (id === 'edge-consecutive-rungs') return <ClimbRow example={edgeExamples.wide} />;
  if (id === 'edge-wide-dist') return <ClimbRow example={edgeExamples.wide} />;
  return null;
}
