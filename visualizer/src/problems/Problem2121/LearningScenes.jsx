// Scenes for the guided story. Requirement scenes show one authored example with its answer; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_CASES, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function Example({ arr }) {
  const { result } = buildTrace({ arr });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example input">{arr.map((value, i) => <span key={i} style={chip}>{i}:{value}</span>)}</div>
    <output aria-label="Example output">{`Output: [${result.join(', ')}]`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this phase's frame.
function StepState({ step }) {
  const { groups = [], result = [], current = null } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {current !== null && <small>current position {current}</small>}
    <div style={row} aria-label="Groups by value">
      {groups.map(g => <span key={g.value} style={chip}>{g.value}: [{g.positions.join(', ')}]</span>)}
    </div>
    <div style={row} aria-label="Interval sums so far">
      {result.map((x, i) => <span key={i} style={chip}>{i}:{x ?? '·'}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    {run && <div style={row} aria-label="Current input">{run.input.arr.map((value, i) => <span key={i} style={chip}>{i}:{value}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    {run && <output aria-label="Expected answer">{`Expected output: [${run.result.join(', ')}]`}</output>}
  </>;
  if (id === 'interval-rule') return <>
    <p>{beat?.narration}</p>
    <Example arr={edgeExamples.mixed} />
  </>;
  if (EDGE_CASES[id]) {
    const { example } = EDGE_CASES[id];
    return <>
      <p>{beat?.narration}</p>
      {example ? <Example arr={edgeExamples[example]} /> : <p role="note">The input limits are checked before any trace step runs.</p>}
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (['build-groups', 'sweep-groups', 'result'].includes(id)) return <p role="status">{beat?.narration}</p>;
  return <p>{beat?.narration}</p>;
}
