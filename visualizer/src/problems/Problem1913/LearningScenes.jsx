// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { buildTrace } from './algorithm.js';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--primary)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// The values in sorted order. Once sorting is done, the two ends carry the roles used by the products.
function SortedStrip({ values, roles = false }) {
  const n = values.length;
  const roleOf = i => (!roles ? '' : i >= n - 2 ? 'largest' : i <= 1 ? 'smallest' : '');
  return <div aria-label="Sorted values" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, i) => <span key={i} style={chip(roleOf(i) !== '')} data-role={roleOf(i)}>
        {value}{roleOf(i) && <small style={{ color: 'var(--text-dim)', marginLeft: 4 }}>{roleOf(i)}</small>}
      </span>)}
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the sorted values and the products known so far.
function FrameState({ step }) {
  const { input, sorted, big, small, result, phase } = step;
  const showRoles = phase !== 'sort';
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {input && <div aria-label="Input order" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <small style={{ color: 'var(--text-dim)' }}>Input order:</small>
      {input.map((value, i) => <span key={i} style={chip(phase === 'sort')}>{value}</span>)}
    </div>}
    <SortedStrip values={sorted} roles={showRoles} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
      <span style={chip()}>Largest product: {big ?? '-'}</span>
      <span style={chip()}>Smallest product: {small ?? '-'}</span>
      <span style={chip(result !== null && result !== undefined)}>Difference: {result ?? '-'}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (beat?.step) return <>{narration}<FrameState step={beat.step} /></>;

  if (beat?.nums) {
    const trace = buildTrace({ nums: beat.nums });
    const sorted = [...beat.nums].sort((a, b) => a - b);
    return <>
      {narration}
      <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
        <span style={chip()}>Input {beat.nums.join(', ')}</span>
        <SortedStrip values={sorted} roles />
        <output aria-label="Answer for this example">{`Largest ${trace.frames.at(-1).big} − smallest ${trace.frames.at(-1).small} = ${trace.result}`}</output>
      </div>
    </>;
  }

  if (id === 'input-output' && run) return <>
    {narration}
    <span style={chip()}>Input {run.input.nums.join(', ')}</span>
  </>;

  if (id === 'expected-answer' && run) return <>
    {narration}
    <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>
  </>;

  if (id === 'edge-short-input') return <>
    {narration}
    <p role="note">The input needs at least four values, so the parser shows a message instead of a trace.</p>
  </>;

  if (narration) return narration;
  return null;
}
