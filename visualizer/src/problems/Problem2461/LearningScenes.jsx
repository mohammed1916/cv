// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from the trace beat.
import { edgeExamples, windowsOf, answerOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

function NumsRow({ nums, k }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Array values">
    {nums.map((value, i) => <span key={i} style={chip(i < k)}>{value}</span>)}
    {k !== undefined && <small style={{ width: '100%', textAlign: 'center' }}>length k = {k}, highlighted values are the first window</small>}
  </div>;
}

// Each window of length k with its sum and distinct count; eligible windows are marked.
function WindowList({ nums, k }) {
  return <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, justifyItems: 'center' }} aria-label="Windows of length k">
    {windowsOf(nums, k).map(w => <li key={w.start}>
      <span style={chip(w.eligible)}>
        {nums.slice(w.start, w.end + 1).join(', ')} → sum {w.sum}, {w.distinct} distinct {w.eligible ? '(counts)' : '(repeat)'}
      </span>
    </li>)}
  </ul>;
}

function Answer({ nums, k }) {
  return <output aria-label="Answer for this example">{`Answer: ${answerOf(nums, k)}`}</output>;
}

// Implementation beat: the state after this trace operation.
function StepState({ step, k }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.l >= 0 && <small>window from {step.l} to {step.r} · sum {step.sum} · {step.distinct} of {k} distinct</small>}
    {step.l < 0 && <output aria-label="Best">{`Best so far: ${step.best}`}</output>}
  </div>;
}

function Example({ example }) {
  const { nums, k } = example;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <NumsRow nums={nums} k={k} />
    <WindowList nums={nums} k={k} />
    <Answer nums={nums} k={k} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of integers nums and a length k, given as JSON. Output: the largest sum of a length-k window whose values are all different, or 0 if there is none.</p>
    {run && <NumsRow nums={run.input.nums} k={run.input.k} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'window-rule') return <>
    <p>Only windows of exactly length k are candidates. A candidate counts when all k of its values are different.</p>
    {run && <WindowList nums={run.input.nums} k={run.input.k} />}
  </>;
  if (id === 'slide-one-window') return <>
    <p>The window moves one position at a time. One value enters on the right and one leaves on the left.</p>
    <Example example={edgeExamples.laterWins} />
  </>;
  if (id === 'count-repeats') return <>
    <p>Each value in the window gets a count. A count of two or more means the window repeats that value.</p>
    <Example example={edgeExamples.wholeRepeat} />
  </>;
  if (id === 'distinct-equals-k') return <>
    <p>A window with k distinct values has no repeats. A window with fewer distinct values than k must be skipped.</p>
    <Example example={edgeExamples.slidePastRepeat} />
  </>;
  if (id === 'brute-force-scan') return <>
    <p>Each window is checked on its own, reading all k values every time. The check is easy to trust but repeats the same reads.</p>
    <Example example={edgeExamples.wholeDistinct} />
  </>;
  if (id === 'shrink-until-distinct') return <>
    <p>When the window repeats a value, the left end moves forward until the repeat is gone. This keeps the window distinct but needs extra steps to track positions.</p>
    <Example example={edgeExamples.slidePastRepeat} />
  </>;
  if (id === 'counted-window') return <>
    <p>The window keeps a count for each value. Entering and leaving a value updates one count, so the repeat check is immediate.</p>
    <Example example={edgeExamples.laterWins} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen strategy slides a window of length k and keeps counts. It records a sum only when the window has k distinct values.</p>
    {run && <Example example={run.input} />}
  </>;
  if (id === 'edge-single-element') return <>
    <p>Example: one value and k equal to one.</p>
    <Example example={edgeExamples.single} />
  </>;
  if (id === 'edge-k-equals-length') return <>
    <p>Example: k equals the length, and all values are different.</p>
    <Example example={edgeExamples.wholeDistinct} />
  </>;
  if (id === 'edge-k-equals-length-repeat') return <>
    <p>Example: k equals the length, but a value repeats inside the only window.</p>
    <Example example={edgeExamples.wholeRepeat} />
  </>;
  if (id === 'edge-length-one-window') return <>
    <p>Example: k equals one, so each single value is its own window.</p>
    <Example example={edgeExamples.singleWindowK1} />
  </>;
  if (id === 'edge-no-valid-window') return <>
    <p>Example: the only window repeats a value, so nothing is eligible.</p>
    <Example example={edgeExamples.wholeRepeat} />
  </>;
  if (id === 'edge-repeat-left-of-window') return <>
    <p>Example: the first window repeats a value, and the next windows are distinct.</p>
    <Example example={edgeExamples.slidePastRepeat} />
  </>;
  if (id === 'edge-later-window-wins') return <>
    <p>Example: an early window is skipped, and a later distinct window has the larger sum.</p>
    <Example example={edgeExamples.laterWins} />
  </>;
  if (id === 'edge-repeat-outside-window') return <>
    <p>Example: the repeated value sits in a window that is not eligible, so only distinct windows are compared.</p>
    <Example example={edgeExamples.laterWins} />
  </>;
  if (beat?.step) return <StepState step={beat.step} k={run?.input?.k} />;
  if (id === 'return-best') return <p role="status">This input has no finishing frame to show.</p>;
  return null;
}
