// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeInputs, answerFor, pivotRows } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The array as chips, with the replacement value shown when a change is part of the scene.
function ArrayRow({ nums, k, changeIndex }) {
  return <div style={row} aria-label="Array values">
    {nums.map((v, i) => <span key={i} style={{ ...chip, outline: i === changeIndex ? '2px solid var(--text)' : 'none' }}>
      {i === changeIndex ? `${v}→${k}` : v}
    </span>)}
  </div>;
}

// Split points with their imbalance: a split is balanced when its imbalance is 0.
function PivotTable({ nums }) {
  const rows = pivotRows(nums);
  return <table aria-label="Split imbalances" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)', justifySelf: 'center' }}>
    <thead><tr><th style={{ padding: '2px 6px' }}>split</th>{rows.map(r => <th key={r.p} style={{ padding: '2px 6px' }}>{r.p}</th>)}</tr></thead>
    <tbody><tr><th style={{ padding: '2px 6px', textAlign: 'left' }}>imbalance</th>{rows.map(r => <td key={r.p} style={{ border: '1px solid var(--border)', padding: '2px 6px', textAlign: 'center' }}>{r.imbalance}</td>)}</tr></tbody>
  </table>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const { nums = [], k, total, change, count, best } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>total {total}</small>
    {nums.length > 0 && <ArrayRow nums={nums} k={k} changeIndex={change ? change.index : -1} />}
    {change && <small>delta {change.delta} for index {change.index}</small>}
    <output aria-label="Valid pivots">{`Valid splits in this step: ${count}`}{best !== undefined ? ` · best so far ${best}` : ''}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: the array and the replacement value k, both as whole numbers.</p>
    <ArrayRow nums={run.input.nums} k={run.input.k} changeIndex={-1} />
    <p>Output: the largest number of balanced splits.</p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'change-rule') return <>
    <p>One value may become k. Splits are counted for the original array and for each single change.</p>
    <ArrayRow nums={run.input.nums} k={run.input.k} changeIndex={-1} />
  </>;
  if (id === 'pivot-balance' || id === 'difference-view') return <>
    <p>{id === 'pivot-balance' ? 'A split is balanced at imbalance 0.' : 'Each split has its own imbalance; zero means balanced.'}</p>
    <PivotTable nums={run.input.nums} />
  </>;
  if (id === 'shift-rule') return <>
    <p>A change at index i moves splits at or before i one way, and splits after i the other way.</p>
    <PivotTable nums={run.input.nums} />
  </>;
  if (id.startsWith('edge-')) {
    const input = edgeInputs[id] ?? edgeExamples.keepOriginal;
    return <>
      <p>Example for this edge case:</p>
      <ArrayRow nums={input.nums} k={input.k} changeIndex={-1} />
      <output aria-label="Answer for this example">{`Answer ${answerFor(input)} (k = ${input.k})`}</output>
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
