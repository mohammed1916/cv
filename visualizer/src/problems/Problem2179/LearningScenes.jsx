// Scenes for the guided story. Requirement and edge scenes show an authored example; implementation scenes show the trace frame.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

const EDGE_KEY = {
  'edge-minimum-size': 'minimal', 'edge-identical-order': 'identical', 'edge-opposite-order': 'opposite',
  'edge-single-triple': 'singleTriple', 'edge-value-zero': 'mixed', 'edge-largest-size': 'largest', 'edge-mixed-order': 'mixed',
};

// Two rows of positions, with the given values tinted.
function PairRows({ example, highlight = [] }) {
  const row = (label, arr) => <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
    <strong style={{ minWidth: 60 }}>{label}</strong>
    {arr.map((v, i) => <span key={i} style={chip(highlight.includes(v))} data-value={v}><small>{i}</small> {v}</span>)}
  </div>;
  return <div style={{ display: 'grid', gap: 8 }} aria-label="Example arrays">
    {row('nums1', example.nums1)}
    {row('nums2', example.nums2)}
  </div>;
}

function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  return <output aria-label="Answer for this example">{`Good triplets: ${result}`}</output>;
}

// One frame of the trace, shown as the state after that operation.
function FrameState({ step, nums1, nums2 }) {
  const left = new Set(step.leftSet ?? []);
  const right = new Set(step.rightSet ?? []);
  const y = step.y ?? -1;
  return <div style={{ display: 'grid', gap: 8 }}>
    <p><strong>{step.phase === 'start' ? 'Positions recorded' : step.phase === 'done' ? 'Answer' : `Middle value ${y}`}</strong></p>
    {step.phase === 'start' && <div aria-label="Positions" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {nums1.map((v, i) => <span key={i} style={chip(false)}>{`value ${v}: nums1 ${i}, nums2 ${step.pos2[v]}`}</span>)}
    </div>}
    {step.phase === 'middle' && <div aria-label="Sides of the middle value" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {nums1.map(v => <span key={v} style={chip(v === y)} data-side={v === y ? 'middle' : left.has(v) ? 'left' : right.has(v) ? 'right' : 'none'}>
        {v === y ? `${v} middle` : left.has(v) ? `${v} left` : right.has(v) ? `${v} right` : `${v} unused`}
      </span>)}
    </div>}
    <small>Running total: {step.total}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <FrameState step={beat.step} nums1={run.input.nums1} nums2={run.input.nums2} />;
  if (id === 'input-output') return <>
    <p>Input: two permutations of the values 0 to n - 1 with n from 3 to 8. Output: one number, the count of good triplets.</p>
    <PairRows example={edgeExamples.mixed} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result}` : 'Choose an input to see its answer.'}</output>
  </>;
  if (id === 'triple-rule') return <>
    <p>A triplet counts when its three values appear in the same relative order in both arrays.</p>
    <PairRows example={edgeExamples.singleTriple} highlight={[0, 1, 2]} />
  </>;
  if (EDGE_KEY[id]) return <>
    <PairRows example={edgeExamples[EDGE_KEY[id]]} />
    <ExampleAnswer example={edgeExamples[EDGE_KEY[id]]} />
  </>;
  if (id === 'edge-invalid-input') return <p role="note">A repeated value such as nums1 [0, 1, 1] is rejected. Each array must hold every value from 0 to n - 1 exactly once.</p>;
  return null;
}
