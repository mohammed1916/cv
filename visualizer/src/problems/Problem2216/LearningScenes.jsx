// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, answerFor } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A short array shown as value chips, with its answer and the kept list the scan ends with.
function Example({ nums, label }) {
  const { result, frames } = buildTrace({ nums });
  const kept = frames[frames.length - 1].kept ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Example ${nums.join(', ')}`}>
      {nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    {label && <small>{label}</small>}
    <output aria-label="Answer for this example">{`Deletions: ${result} · kept: [${kept.join(', ')}]`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nums = [], kept = [], deleted = 0, index = -1 } = step;
  const current = index >= 0 ? nums[index] : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {current !== null && <small>value {current} at index {index}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Kept values">
      {kept.length ? kept.map((value, i) => <span key={i} style={chip}>{value}</span>) : <em>nothing kept yet</em>}
    </div>
    <output aria-label="Deleted so far">{`Deleted so far: ${deleted}`}</output>
  </div>;
}

// Each edge-case scene shows the authored example that demonstrates it.
const EDGE_VIEW = {
  'edge-already-beautiful': { nums: edgeExamples.beautifulPairs, label: 'Pairs (2,5) and (2,5): nothing is removed.' },
  'edge-equal-run': { nums: edgeExamples.equalRun, label: 'The second and third 3s are removed.' },
  'edge-all-equal': { nums: edgeExamples.allEqual, label: 'No pair can hold two different values.' },
  'edge-single-value': { nums: edgeExamples.singleValue, label: 'One value has no partner.' },
  'edge-trailing-unmatched': { nums: edgeExamples.trailingValue, label: 'The pair (4,0) forms; 1 has no partner.' },
  'edge-zero-values': { nums: edgeExamples.zeroMix, label: 'Zeros and fives are compared by equality only.' },
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of integers, from 1 to 14 values, each from 0 to 5. Output: the fewest values to delete.</p>
    <Example nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'keep-rule') return <>
    <p>The kept array needs even length, with each pair of positions holding two different values.</p>
    <Example nums={edgeExamples.beautifulPairs} label="Pairs at positions 0-1 and 2-3 differ." />
  </>;
  if (EDGE_VIEW[id]) return <Example nums={EDGE_VIEW[id].nums} label={EDGE_VIEW[id].label} />;
  if (id === 'edge-empty-rejected') return <p role="note">An empty array is rejected by the input check. The answer needs at least one value.</p>;
  if (id === 'edge-length-cap') return <p role="note">The visualization accepts 1 to 14 values, each from 0 to 5. Longer or larger inputs show an input message.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'parity-fix') return <p role="status">The kept list has even length here, so no final removal runs.</p>;
  if (id === 'chosen-strategy') return <output aria-label="Answer for the current input">{`Answer: ${answerFor(run.input.nums)}`}</output>;
  return null;
}
