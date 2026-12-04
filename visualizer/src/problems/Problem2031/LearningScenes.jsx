// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswer, IMPLEMENTATION_PHASE } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The input as +1 / -1 steps, with the running prefix balances underneath.
function Balances({ nums, highlight }) {
  let balance = 0
  const prefix = [0]
  for (const v of nums) { balance += v === 1 ? 1 : -1; prefix.push(balance) }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Input values">
      {nums.map((v, i) => <span key={i} style={chip}>{v} ({v === 1 ? '+1' : '-1'})</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Prefix balances">
      {prefix.map((p, i) => <span key={i} style={{ ...chip, background: i === highlight ? 'var(--primary-glow)' : 'var(--surface2)' }}>{p}</span>)}
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nums = [], prefix = [], j, count } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Prefix balances so far">
      {prefix.map((p, i) => <span key={i} style={{ ...chip, background: i === j ? 'var(--primary-glow)' : 'var(--surface2)' }}>{p}</span>)}
    </div>
    <small>{nums.length ? `${nums.length} input entries` : ''}{count !== undefined ? ` · subarrays counted so far: ${count}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 0s and 1s. Output: one number, the count of subarrays with more ones than zeros.</p>
    {run && <Balances nums={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'subarray-rule') return <>
    <p>A subarray qualifies when its ones are strictly more than its zeros.</p>
    {run && <Balances nums={run.input} />}
  </>;
  if (id.startsWith('edge-')) {
    const input = id === 'edge-empty' ? null : edgeExamples[{
      'edge-single-one': 'single', 'edge-single-zero': 'zero', 'edge-all-ones': 'allOnes',
      'edge-all-zeros': 'allZeros', 'edge-equal-balance': 'tie', 'edge-half-is-not-more': 'tie',
      'edge-leading-zeros': 'leadingZeros',
    }[id]];
    if (!input) return <p role="note">An empty array is rejected by the input check, so there is no answer to show.</p>;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <Balances nums={input} />
      <output aria-label="Answer for this example">{`Answer: ${edgeAnswer(id)}`}</output>
    </div>;
  }
  if (IMPLEMENTATION_PHASE[id]) {
    if (beat?.step) return <StepState step={beat.step} />;
    return <p role="status">This phase has no step for the current input.</p>;
  }
  return null;
}
