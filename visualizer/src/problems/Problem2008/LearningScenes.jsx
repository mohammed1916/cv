// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace beat.
import { edgeExamples, getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The rides as chips, with the answer the example produces.
function RideExample({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Rides in this example">
      {example.rides.map(([s, e, tip], i) => <span key={i} style={chip}>{s} → {e}, tip {tip}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Totals by point for one trace beat, with the ride it used when there is one.
function StepState({ step }) {
  const { x, best, chosen } = step.snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>point {x}</small>
    <div style={row} aria-label="Totals by point">
      {best.slice(0, x + 1).map((total, p) => <span key={p} style={{ ...chip, fontWeight: p === x ? 700 : 400 }}>{p}: {total}</span>)}
    </div>
    {chosen && <output aria-label="Ride taken">{`Ride ${chosen[0]} → ${chosen[1]} sets the total at point ${x}.`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a road length n and rides [start, end, tip]. Output: the largest total you can earn.</p>
    {run && <div style={row} aria-label="Rides in the current input">{run.input.rides.map(([s, e, tip], i) => <span key={i} style={chip}>{s} → {e}, tip {tip}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  </>;
  if (id === 'pay-rule') return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={{ n: 10, rides: [[1, 10, 20]] }} />
  </>;
  if (id === 'no-overlap-rule') return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={edgeExamples.overlap} />
  </>;
  if (id === 'edge-invalid-ride') return <p role="note">{getLearningSteps({ scene, run }).at(-1).narration}</p>;
  if (EDGE_SCENES.has(id)) return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={edgeExamples[EDGE_KEY[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}

const EDGE_KEY = {
  'edge-meet-at-point': 'meet',
  'edge-long-ride': 'long',
  'edge-start-not-one': 'lateStart',
  'edge-overlap': 'overlap',
  'edge-zero-tip': 'zeroTip',
  'edge-adjacent': 'adjacent',
};
const EDGE_SCENES = new Set(Object.keys(EDGE_KEY));
