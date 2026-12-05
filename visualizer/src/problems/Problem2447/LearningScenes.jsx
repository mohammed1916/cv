// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, countMatches, runningGcds, EDGE_EXAMPLE_IDS } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The gcd chain of subarrays that start at one index, shrinking toward its final value.
function GcdChain({ nums, start = 0, k }) {
  const chain = runningGcds(nums, start);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>subarrays starting at index {start}</small>
    <div style={row} aria-label="Running gcd chain">
      {chain.map(item => <span key={item.end} style={chip}>{`${start}..${item.end}: gcd ${item.gcd}${k !== undefined && item.gcd === k ? ' = k' : ''}`}</span>)}
    </div>
  </div>;
}

// One authored edge-case example: its values, k, and the expected count.
function EdgeExample({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example values">
      {example.nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <small>k = {example.k}</small>
    <output aria-label="Answer for this example">{`Subarrays with gcd ${example.k}: ${countMatches(example)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { l, r, g, count } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {l >= 0 && <small>subarray {l}..{r} · gcd {g}</small>}
    <output aria-label="Count so far">{`count ${count}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with nums and k. Output: the number of subarrays whose gcd equals k.</p>
    <div style={row} aria-label="Input values">
      {run.input.nums.map((value, index) => <span key={index} style={chip}>{`${index}: ${value}`}</span>)}
      <span style={chip}>{`k = ${run.input.k}`}</span>
    </div>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'gcd-rule') return <GcdChain nums={run.input.nums} k={run.input.k} />;
  if (id === 'edge-empty') return <p role="note">An empty nums list is rejected by the input check, so there is no subarray to count.</p>;
  if (EDGE_EXAMPLE_IDS[id]) return <EdgeExample example={edgeExamples[EDGE_EXAMPLE_IDS[id]]} />;
  if (id === 'fixed-start-shrinks' || id === 'divisor-chain') return <GcdChain nums={run.input.nums} k={run.input.k} />;
  if (id === 'stop-when-below-k') return <GcdChain nums={edgeExamples.lackingFactor.nums} start={0} k={edgeExamples.lackingFactor.k} />;
  if (id === 'recompute-every-subarray' || id === 'extend-each-start' || id === 'sweep-gcd-counts') return <p><strong>{scene.title}</strong></p>;
  if (id === 'chosen-strategy') return <p><strong>Extend each start, track the running gcd, stop below k.</strong></p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'return-count') return <output aria-label="Result">{`Answer: ${run.result}`}</output>;
  return null;
}
