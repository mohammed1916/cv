// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { boundaryBalances, edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_BY_SCENE = {
  'edge-full-equal': 'fullEqual',
  'edge-no-match': 'noMatch',
  'edge-one-equal-position': 'oneEqualPosition',
  'edge-single-element': 'singleElement',
  'edge-earliest-boundary': 'earliestBoundary',
};

// Boundary balances for one example, shown as chips with the boundary index.
function BalanceRow({ nums1, nums2 }) {
  const balances = boundaryBalances(nums1, nums2);
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Balance at each boundary">
    {balances.map((value, k) => <span key={k} style={chip}>{k}: {value}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { diff = [], k, balance, first, widest } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Balances so far">
      {diff.map((value, i) => <span key={i} style={{ ...chip, outline: i === k ? '2px solid var(--primary)' : 'none' }}>{i}: {value}</span>)}
    </div>
    <small>boundary {k} · balance {balance}{first !== null && first !== undefined ? ` · first seen at ${first}` : ''} · widest {widest}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two binary arrays of equal length, given as one JSON object. Output: the widest matching interval width.</p>
    <BalanceRow nums1={run.input.nums1} nums2={run.input.nums2} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'segment-rule' || id === 'balance-rule') return <>
    <p>Balances are read at boundaries 0 to n. Equal balances at two boundaries bound an interval with equal sums.</p>
    {run && <BalanceRow nums1={run.input.nums1} nums2={run.input.nums2} />}
  </>;
  if (EXAMPLE_BY_SCENE[id]) {
    const example = edgeExamples[EXAMPLE_BY_SCENE[id]];
    return <>
      <p>Example: nums1 {JSON.stringify(example.nums1)}, nums2 {JSON.stringify(example.nums2)}.</p>
      <BalanceRow nums1={example.nums1} nums2={example.nums2} />
    </>;
  }
  if (id === 'edge-length-limits') return <p role="note">Both arrays must have the same length from 1 to 50, and every value must be 0 or 1.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
