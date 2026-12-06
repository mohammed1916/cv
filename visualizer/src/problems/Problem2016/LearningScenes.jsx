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

const cellBase = { minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' };
const hotCell = { ...cellBase, fontWeight: 700, background: 'var(--primary)', color: 'var(--on-primary, #fff)' };
const pointerText = { fontFamily: 'monospace', minWidth: 40, textAlign: 'center', fontSize: 12 };

// Array cells with the running-minimum pointer (min) and the current pointer (j) drawn under them.
function ValueCells({ nums, min = -1, current = -1, label }) {
  return <div aria-label={label} style={{ display: 'grid', gap: 2, justifyItems: 'center' }}>
    <div style={row}>
      {nums.map((value, index) => <span key={index} style={index === current || index === min ? hotCell : cellBase}>{value}</span>)}
    </div>
    <div style={row}>
      {nums.map((_, index) => <span key={index} style={pointerText}>
        {index === min && index === current ? 'min, j' : index === min ? 'min' : index === current ? 'j' : ''}
      </span>)}
    </div>
    <div style={row}>
      {nums.map((_, index) => <span key={index} style={pointerText}>[{index}]</span>)}
    </div>
  </div>;
}

function ExampleRow({ nums }) {
  const result = buildTrace(nums).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ValueCells nums={nums} label="Example values" />
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this operation, drawn on the same cells the code reads.
function StepState({ step }) {
  const { nums, minValue, best, l, r } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ValueCells nums={nums} min={l} current={r} label="Trace cells" />
    <div style={row} aria-label="Trace state">
      <span style={chip}>smallest so far: {minValue} (index {l})</span>
      <span style={chip}>current nums[j]: {nums?.[r]}</span>
      <span style={chip}>best: {best}</span>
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
