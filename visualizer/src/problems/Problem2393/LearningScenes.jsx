// Scenes for the guided story. Edge cases show an authored example; implementation scenes show their trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EXAMPLE_FOR_SCENE = {
  'edge-single-element': ['single', 'single'],
  'edge-fully-increasing': ['rising', 'rising'],
  'edge-long-run': ['rising', 'rising'],
  'edge-equal-neighbours': ['plateau', 'plateau'],
  'edge-all-equal': ['allEqual', 'allEqual'],
  'edge-descending': ['descending', 'descending'],
  'edge-drop-then-rise': ['zigzag', 'zigzag'],
  'edge-alternating': ['zigzag', 'zigzag'],
};

// Per position: the value, the length of the increasing run ending there, and the running total.
function ExampleTable({ nums }) {
  const { frames, result } = buildTrace({ nums });
  const rows = frames.filter(frame => frame.phase !== 'done');
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>
    <table aria-label="Run length and total for each position" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th>position</th><th>run ending here</th><th>running total</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.r}>
        <td>{row.r}</td><td>{row.r - row.l + 1}</td><td>{row.count}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, nums }) {
  const value = nums[step.r];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.r >= 0 && <small>position {step.r}, value {value}</small>}
    <output aria-label="Running total">{`Total so far: ${step.count}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: nums, an array of integers. Output: one number, the count of strictly increasing contiguous subarrays.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{run.input.nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}</div>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'rule-strictly-greater') return <>
    <p>Only a strict rise extends a run: each value must be larger than the value before it.</p>
    <ExampleTable nums={edgeExamples.plateau} />
  </>;
  if (EXAMPLE_FOR_SCENE[id]) {
    const [key] = EXAMPLE_FOR_SCENE[id];
    const nums = edgeExamples[key];
    return <>
      <p>Example for this edge case. The answer for this example is {edgeAnswers[key]}.</p>
      <ExampleTable nums={nums} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} nums={run.input.nums} />;
  if (id === 'restart-run') return <p role="status">The current input never restarts a run, so this step does not run.</p>;
  return null;
}
