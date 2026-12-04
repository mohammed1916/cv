// Scenes for the guided story. Edge cases show their authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const marked = { ...chip, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The array as a row of values, with the ones in the optional window [l, r] (wrapping) highlighted.
function Ring({ nums, l = -1, r = -1 }) {
  const n = nums.length;
  const k = nums.reduce((sum, v) => sum + v, 0);
  const inWindow = i => {
    if (l < 0 || r < 0 || k === 0) return false;
    return l <= r ? i >= l && i <= r : i >= l || i <= r;
  };
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Circular array">
      {nums.map((v, i) => <span key={i} style={inWindow(i) ? marked : chip} data-index={i}>{v}</span>)}
    </div>
    <small>{n} values, the last position is next to the first</small>
  </div>;
}

function EdgeScene({ id }) {
  const nums = edgeExamples[EDGE_EXAMPLE[id]];
  const result = buildTrace({ nums }).result;
  return <>
    <Ring nums={nums} />
    <output aria-label="Answer for this example">{`Minimum swaps for this example: ${result}`}</output>
  </>;
}

function StepState({ step }) {
  const { l, r, inside, best, result } = step;
  const hasWindow = l !== undefined && l >= 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {hasWindow && <small>window from {l} to {r} (wrapping) · ones inside {inside} · best {best}</small>}
    {!hasWindow && result !== null && result !== undefined && <output aria-label="Result">{`Swaps needed: ${result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a circular array of 0s and 1s. Output: the fewest swaps that group all ones into one block.</p>
    <Ring nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run.result} swap${run.result === 1 ? '' : 's'}`}</output>
  </>;
  if (id === 'circular-rule') return <>
    <p>The ones gather in a window of exactly k positions, where k is the number of ones. Ones outside the window each need one swap.</p>
    <Ring nums={edgeExamples.wrapContiguous} l={3} r={0} />
  </>;
  if (id.startsWith('edge-')) return <>
    <p>{beat?.narration ?? ''}</p>
    <EdgeScene id={id} />
  </>;
  if (id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-strategy') return <>
    <p>{beat?.narration ?? ''}</p>
    <Ring nums={run.input.nums} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
