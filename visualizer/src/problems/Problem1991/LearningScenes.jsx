// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, balancedIndices, leftmostBalance } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
});

// The values as chips, with the answer index highlighted and the balanced indices listed.
function ExampleStrip({ nums }) {
  const balanced = balancedIndices(nums);
  const answer = leftmostBalance(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={chip(index === answer)} data-index={index}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Balanced indices: ${balanced.length ? balanced.join(', ') : 'none'}. Answer: ${answer}.`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nums, total, index, left, right, answer } = step.snapshot;
  const hasIndex = index >= 0;
  // Left of the current index, the current value, then right of it: the split this step compares.
  const leftValues = hasIndex ? nums.slice(0, index) : [];
  const rightValues = hasIndex ? nums.slice(index + 1) : [];
  const block = (values, label, tone) => <div style={{ display: 'grid', gap: 4, justifyItems: 'center' }} aria-label={label}>
    <small>{label}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {values.length ? values.map((value, i) => <span key={i} style={{ ...chip(false), background: tone }}>{value}</span>) : <small>empty</small>}
    </div>
  </div>;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {hasIndex ? <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', alignItems: 'center' }} aria-label="Values">
      {block(leftValues, `Left sum ${left}`, 'color-mix(in srgb, var(--primary) 14%, transparent)')}
      <span style={chip(true)} aria-label={`Current index ${index}`}>{nums[index]}</span>
      {block(rightValues, `Right sum ${right ?? '-'}`, 'var(--surface2)')}
    </div> : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Values">
      {nums.map((value, i) => <span key={i} style={chip(false)}>{value}</span>)}
    </div>}
    <small>{`total ${total}`}{index >= 0 ? ` · index ${index} · left ${left}` : ''}{right !== null && right !== undefined ? ` · right ${right}` : ''}{answer >= 0 ? ` · answer ${answer}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: an array of whole numbers. Output: the leftmost index whose two sides have equal sums, or -1.</p>
    <ExampleStrip nums={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'edge-singleton') return <ExampleStrip nums={edgeExamples.singleton} />;
  if (id === 'edge-multiple-balances') return <ExampleStrip nums={edgeExamples.multipleBalances} />;
  if (id === 'edge-no-balance') return <ExampleStrip nums={edgeExamples.noBalance} />;
  if (id === 'edge-all-zeros') return <ExampleStrip nums={edgeExamples.allZeros} />;
  if (id === 'edge-last-index') return <ExampleStrip nums={edgeExamples.lastIndex} />;
  if (id === 'edge-negatives') return <ExampleStrip nums={edgeExamples.negatives} />;
  if (id === 'edge-empty-input') return <p role="note">An empty array is rejected by the input check, so there is no index to report.</p>;
  if (id === 'edge-value-limits') return <p role="note">Values outside -1000 to 1000, or arrays longer than 100, are rejected by the input check.</p>;
  return null;
}
