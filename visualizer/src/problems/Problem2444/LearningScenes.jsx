// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (inRange, active) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: inRange ? 'var(--surface2)' : 'color-mix(in srgb, var(--text-dim) 25%, transparent)',
  textDecoration: inRange ? 'none' : 'line-through',
});

// The array as chips. Values outside [minK, maxK] are struck through; an optional window is outlined.
function Strip({ input, span }) {
  const { nums, minK, maxK } = input;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Array values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => {
        const inRange = value >= minK && value <= maxK;
        const active = span ? i >= span.l && i <= span.r : false;
        return <span key={i} data-index={i} style={chip(inRange, active)}>{value}</span>;
      })}
    </div>
    <small>minK {minK} · maxK {maxK}</small>
  </div>;
}

// The trace beat for an implementation or walkthrough scene: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>end index {step.i} · lastBad {step.l - 1} · lastMin {step.lastMin} · lastMax {step.lastMax}</small>
    <output aria-label="Running count">{`count ${step.count}`}</output>
  </div>;
}

const EDGE_KEYS = {
  'edge-single-element': 'single',
  'edge-equal-bounds': 'equalBounds',
  'edge-missing-max': 'missingMax',
  'edge-missing-min': 'missingMin',
  'edge-out-of-range-blocks': 'blockers',
  'edge-bounds-either-order': 'reversed',
  'edge-all-out-of-range': 'missingMin',
  'edge-counts-accumulate': 'blockers',
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: nums, minK and maxK. Output: one count.</p>
    {run && <Strip input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result}</output>}
  </>;
  if (id === 'bounds-rule') return <>
    <p>Counted subarrays keep every value inside the range and contain both bounds.</p>
    <Strip input={edgeExamples.reversed} span={{ l: 1, r: 5 }} />
  </>;
  if (EDGE_KEYS[id]) {
    const input = edgeExamples[EDGE_KEYS[id]];
    return <>
      <Strip input={input} />
      <output aria-label="Answer for this example">{`Count: ${buildTrace(input).result}`}</output>
    </>;
  }
  if (id === 'chosen-strategy' || id === 'last-seen-positions') return <>
    <p>Three positions are kept: the last barrier, the last minK and the last maxK.</p>
    {run && <Strip input={run.input} />}
  </>;
  if (run) return <Strip input={run.input} />;
  return null;
}
