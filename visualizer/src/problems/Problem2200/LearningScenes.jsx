// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const marked = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// A small authored input: each cell shows its index, and the key and answer indices are highlighted.
function Example({ input }) {
  const { nums, key, k } = input;
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>key {key}, distance {k}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example array">
      {nums.map((value, index) => <span key={index} style={value === key ? marked : chip}>{index}: {value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Indices: ${result.length ? result.join(', ') : 'none'}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { marked: flags = [], nums = [], key, k } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Marked flags">
      {nums.map((value, index) => <span key={index} style={flags[index] ? marked : chip}>{index}: {value}{flags[index] ? ' ✓' : ''}</span>)}
    </div>
    <small>key {key}, distance {k}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of up to 14 integers from 0 to 9, a key value, and a distance k. Output: the indices within distance k of a key, in increasing order.</p>
    {run && <Example input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result.length ? run.result.join(', ') : 'none'}</output>}
  </>;
  if (id === 'rule-distance') return <>
    <p>A key at index 4 with k equal to 1 covers indices 3, 4 and 5. Both ends are included.</p>
    <Example input={{ nums: [0, 0, 0, 0, 2, 0, 0, 0], key: 2, k: 1 }} />
  </>;
  if (id === 'edge-lone-value') return <>
    <p>Example: the array holds one value, and it is the key.</p>
    <Example input={edgeExamples.lone} />
  </>;
  if (id === 'edge-radius-zero') return <>
    <p>Example: with k equal to zero, the answer is exactly the key positions.</p>
    <Example input={edgeExamples.radiusZero} />
  </>;
  if (id === 'edge-wide-radius') return <>
    <p>Example: the radius is as large as the array, so one key covers everything.</p>
    <Example input={edgeExamples.wideRadius} />
  </>;
  if (id === 'edge-clamped-ends') return <>
    <p>Example: blocks near index zero are clipped at the left end.</p>
    <Example input={edgeExamples.clampedEnds} />
  </>;
  if (id === 'edge-gap-outside') return <>
    <p>Example: the indices in the middle are farther than k from both key groups, so they are not in the answer.</p>
    <Example input={edgeExamples.gapOutside} />
  </>;
  if (id === 'edge-overlapping-windows') return <>
    <p>Example: neighbouring keys cover overlapping blocks, but each index appears once.</p>
    <Example input={edgeExamples.overlap} />
  </>;
  if (id === 'edge-key-absent') return <p role="note">The key must occur in the array. When it does not, the input check rejects the input before any step runs.</p>;
  if (id === 'edge-empty-rejected') return <p role="note">An empty array is rejected by the input check. The answer needs at least one value.</p>;
  if (id === 'key-vouches' || id === 'window-bounds' || id === 'final-scan-sorted') return <p>{beat?.narration}</p>;
  if (id === 'pairwise-check' || id === 'nearest-key-distance' || id === 'mark-windows') return <p>{beat?.narration}</p>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen method marks the block around each key, then reads the marked flags in order.</p>
    {run && <Example input={run.input} />}
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
