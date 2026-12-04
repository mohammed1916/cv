// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-original-absent': 'absentStart',
  'edge-single-value': 'singleFound',
  'edge-duplicates': 'duplicates',
  'edge-gap-in-chain': 'gap',
  'edge-unused-values': 'longChain',
  'edge-long-chain': 'longChain',
  'edge-final-above-1000': 'largeFinal',
  'edge-maximum-bounds': 'largeFinal',
};

// Shows the chain of values for one authored example: the present values, then the first missing one.
function ChainExample({ example }) {
  const { result, frames } = buildTrace(example);
  const input = example;
  const trail = frames[frames.length - 1].trail;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Input values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.nums.map((value, index) => <span key={`${value}-${index}`} style={chip}>{value}</span>)}
    </div>
    <small>start {input.original}</small>
    <output aria-label="Chain for this example">{`${[...trail, result].join(' → ')} (final value ${result})`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, run }) {
  const { current, trail = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Current value" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>current {current}</span>
      {trail.length > 0 && <span style={chip}>doubled from {trail.join(', ')}</span>}
    </div>
    <small>{run?.input ? `${run.input.nums.length} values in the set` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of integers and a starting value. Output: the final value after doubling while the current value is present.</p>
    <ChainExample example={{ nums: [1, 2, 4], original: 1 }} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'doubling-rule') return <>
    <p>While the current value is in the array, double it. The first value that is not in the array is the answer.</p>
    <ChainExample example={{ nums: [3, 6], original: 3 }} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Authored example for this edge case.</p>
    <ChainExample example={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (id === 'membership-lookup' || id === 'doubling-chain' || id === 'stop-at-gap') return <ChainExample example={edgeExamples.gap} />;
  if (['linear-scan', 'sorted-search', 'hash-set', 'chosen-strategy'].includes(id)) return <p>{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
