// Scenes for the guided story. Edge-case scenes use their fixed examples; implementation scenes draw from the trace beat.
import { edgeExamples, arcs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = forward => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: '1px solid var(--border)',
  background: forward ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// Edge lengths as a row; the chips on the forward arc are highlighted.
function Loop({ input, lo, hi }) {
  const arc = lo === undefined ? arcs(input) : { lo, hi };
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div aria-label="Edge lengths" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.distance.map((length, i) => <span key={i} style={chip(i >= arc.lo && i < arc.hi)}>{length}</span>)}
    </div>
    <small>Highlighted edges form the forward arc from stop {arc.lo} to stop {arc.hi}.</small>
  </div>;
}

function Answer({ input }) {
  const { forward, other, result } = arcs(input);
  return <output aria-label="Arc lengths">{`Forward ${forward}, other ${other}, shorter ${result}`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (id === 'expected-answer') return <>
    {narration}
    <output aria-label="Expected answer">{run?.result}</output>
  </>;
  if (id === 'input-output' || id === 'two-arcs-rule' || id === 'shorter-rule'
    || id === 'one-arc-enough' || id === 'loop-total-gives-other' || id === 'subtraction-is-exact') return <>
    {narration}
    {run && <Loop input={run.input} />}
  </>;
  if (edgeExamples[id]) return <>
    {narration}
    <Loop input={edgeExamples[id]} />
    <Answer input={edgeExamples[id]} />
  </>;
  if (id === 'sum-both-arcs' || id === 'total-minus-arc' || id === 'prefix-sums' || id === 'chosen-strategy') return <>
    {narration}
  </>;
  if (beat?.step) {
    const { snapshot } = beat.step;
    return <>
      <p><strong>{beat.step.message}</strong></p>
      <Loop input={run.input} lo={snapshot.lo} hi={snapshot.hi} />
      <output aria-label="Route totals">{`Loop ${snapshot.total} · forward ${snapshot.forward}${snapshot.other !== undefined ? ` · other ${snapshot.other}` : ''}`}</output>
    </>;
  }
  return narration;
}
