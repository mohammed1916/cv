// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace state.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

const EDGE_EXAMPLE = {
  'edge-strict-decrease': 'strictDecrease',
  'edge-all-equal': 'allEqual',
  'edge-equal-then-rise': 'equalThenRise',
  'edge-late-minimum': 'lateMinimum',
  'edge-best-not-global-min': 'bestNotGlobalMin',
  'edge-only-candidate': 'twoEntries',
  'edge-value-bounds': 'twoEntries',
};

function ExampleRow({ nums }) {
  const result = buildTrace(nums).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example values">
      {nums.map((value, index) => <span key={index} style={chip}>{index}: {value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this operation.
function StepState({ step }) {
  const { minValue, best, l, r } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Trace state">
      <span style={chip}>smallest so far: {minValue}</span>
      <span style={chip}>best: {best}</span>
      <span style={chip}>index r: {r}</span>
      <span style={chip}>index l: {l}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const example = EDGE_EXAMPLE[scene.id];
  if (example) return <ExampleRow nums={edgeExamples[example]} />;
  if (scene.id === 'edge-single-value') return <p role="note">A single value cannot be rejected into a pair, so the input check stops it before the trace starts.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
