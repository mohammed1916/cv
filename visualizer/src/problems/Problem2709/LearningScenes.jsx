// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The array with each index shown above its value.
function ValueRow({ nums }) {
  return <div style={row} aria-label="Array values">
    {nums.map((value, index) => <span key={index} style={{ ...chip, display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <small style={{ color: 'var(--text-dim)' }}>{index}</small><strong>{value}</strong>
    </span>)}
  </div>;
}

// A short authored example with its answer, computed by the same trace the visual uses.
function Example({ nums }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ValueRow nums={nums} />
    <output aria-label="Answer for this example">{result ? 'Every index is reachable → true' : 'Some index is cut off → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const groups = step.tags ? Object.entries(step.tags) : [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.current !== null && step.current !== undefined && <small>index {step.current}{step.neighbour !== null && step.neighbour !== undefined ? ` joins index ${step.neighbour}` : ''}{step.prime !== null && step.prime !== undefined ? ` · prime ${step.prime}` : ''}</small>}
    <div style={row} aria-label="Groups of indices">
      {groups.map(([index, group]) => <span key={index} style={chip}>{index}: {group}</span>)}
    </div>
    {step.result !== null && step.result !== undefined && <output aria-label="Result">{`Answer: ${step.result ? 'true' : 'false'}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of 1 to 8 integers, each from 1 to 100, given as JSON. Output: true or false.</p>
    <ValueRow nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'connect-rule') return <>
    <p>Two indices link when their values share a prime factor. A path may pass through other indices.</p>
    <Example nums={edgeExamples.bridge} />
  </>;
  if (id === 'edge-single-index') return <>
    <p>Example: one index only. There is no pair to check, so it is reachable from itself.</p>
    <Example nums={edgeExamples.singleIndex} />
  </>;
  if (id === 'edge-lone-one') return <>
    <p>Example: a single value of 1. It is still one index, so the answer is true.</p>
    <Example nums={edgeExamples.loneOne} />
  </>;
  if (id === 'edge-one-cuts-off') return <>
    <p>Example: a 1 sits between two other values. It shares no factor with them, so it is cut off.</p>
    <Example nums={edgeExamples.cutOffOne} />
  </>;
  if (id === 'edge-repeated-values') return <>
    <p>Example: three equal values. They share every prime, so they all join one group.</p>
    <Example nums={edgeExamples.repeated} />
  </>;
  if (id === 'edge-coprime-pair') return <>
    <p>Example: 5 and 7 have a gcd of 1. Nothing links the two indices.</p>
    <Example nums={edgeExamples.coprimePair} />
  </>;
  if (id === 'edge-bridge-through-middle') return <>
    <p>Example: the first and last values share no prime, but the middle value links to both.</p>
    <Example nums={edgeExamples.bridge} />
  </>;
  if (id === 'edge-one-at-end') return <>
    <p>Example: the same 1 placed after the other values still cuts the array apart.</p>
    <Example nums={edgeExamples.cutOffOne} />
  </>;
  if (id === 'edge-shared-prime-hub') return <>
    <p>Example: three equal values share the prime 3, so that prime acts as a hub.</p>
    <Example nums={edgeExamples.repeated} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
