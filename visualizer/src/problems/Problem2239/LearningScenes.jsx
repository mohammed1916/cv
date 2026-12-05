// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes, sceneText, phaseScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active, best = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: best ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// A small example with its own trace: each value, its distance, and the answer.
function ExampleRow({ nums }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => <span key={i} style={chip(false)}>{value} · distance {Math.abs(value)}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Closest to zero: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, run }) {
  const nums = run?.input?.nums ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Values">
      {nums.map((value, i) => <span key={i} style={chip(i === step.at, value === step.best && i <= Math.max(step.at, 0))}>{value}</span>)}
    </div>
    <output aria-label="Best so far">{`best ${step.best}, distance ${Math.abs(step.best)}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{sceneText[id]}</p>
    <ExampleRow nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{sceneText[id]}</p>
    <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>
  </>;
  if (edgeScenes[id]) return <>
    <p>{sceneText[id]}</p>
    <ExampleRow nums={edgeExamples[edgeScenes[id]]} />
  </>;
  if (phaseScenes[id]) {
    if (beat?.step) return <StepState step={beat.step} run={run} />;
    return <p role="status">{sceneText[id] ?? scene.title}</p>;
  }
  if (id === 'closest-rule') return <>
    <p>{sceneText[id]}</p>
    <ExampleRow nums={run.input.nums} />
  </>;
  return <>
    <p>{sceneText[id] ?? scene.title}</p>
    {run && <ExampleRow nums={run.input.nums} />}
  </>;
}
