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

const cell = { display: 'inline-grid', justifyItems: 'center', minWidth: 34, padding: '4px 6px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', fontFamily: 'monospace' };

// Trace beat for the implementation scenes: the two arrays as cells, the balance table, and the matched window.
function StepState({ step, input }) {
  const { diff = [], k, balance, first, widest } = step.snapshot ?? {};
  const nums1 = input?.nums1 ?? [];
  const nums2 = input?.nums2 ?? [];
  // First boundary for each balance among boundaries 0..k-1, the table the solver keeps.
  const seen = new Map();
  diff.slice(0, Math.max(k, 0)).forEach((value, boundary) => { if (!seen.has(value)) seen.set(value, boundary) });
  const matched = step.phase === 'match' && first !== null && first !== undefined;
  const windowFrom = matched ? first : -1;
  const windowTo = matched ? k - 1 : -2;
  const rowCells = (values, label) => <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }} aria-label={label}>
    {values.map((v, i) => {
      const inWindow = i >= windowFrom && i <= windowTo;
      const current = i === k - 1;
      return <span key={i} style={{ ...cell, outline: current ? '2px solid var(--primary)' : 'none', background: inWindow ? 'var(--surface3, #d9f2e0)' : cell.background }}>
        <span>{v}</span><small>{i}</small>
      </span>;
    })}
  </div>;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
      <small>nums1</small>{rowCells(nums1, 'nums1 cells')}
      <small>nums2</small>{rowCells(nums2, 'nums2 cells')}
      {k > 0 && <small>current index {k - 1} (outlined){matched ? ` · matched window ${first} to ${k - 1}` : ''}</small>}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Balance to first boundary">
      {[...seen.entries()].map(([value, boundary]) => <span key={value} style={{ ...chip, outline: value === balance ? '2px solid var(--primary)' : 'none' }}>balance {value} → first at {boundary}</span>)}
      {!seen.has(balance) && <span style={chip}>balance {balance} is new: store boundary {k}</span>}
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
  if (beat?.step) return <StepState step={beat.step} input={run?.input} />;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
