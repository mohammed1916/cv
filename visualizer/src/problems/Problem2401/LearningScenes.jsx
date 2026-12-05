// Scenes for the guided story. Each edge case has its own scene; trace scenes show the state after one operation.
import { edgeExamples, longestNiceLength } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const bits = (value, width) => value.toString(2).padStart(width, '0');

// Each value with its binary pattern, and the longest nice subarray the example allows.
function ExampleRow({ values }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, index) => <span key={index} style={chip}>{value} = {bits(value, 5)}</span>)}
    </div>
    <output aria-label="Longest nice subarray for this example">{`Longest nice subarray: ${longestNiceLength(values)}`}</output>
  </div>;
}

// Trace beat: the window, its mask and the best length after one operation.
function StepState({ step }) {
  const { l, r, used = 0, best } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>{l >= 0 ? `window ${l}..${r}` : 'window closed'}</small>
    <output aria-label="Bits used by the window">{`mask ${bits(used, 6)}`}</output>
    <output aria-label="Longest">{`best ${best}`}</output>
  </div>;
}

// Each edge-case scene names its example and gives one short label.
const EDGE_VIEW = {
  'edge-singleton': ['single', 'Example: one value.'],
  'edge-repeated': ['repeated', 'Example: three equal values.'],
  'edge-powers': ['powers', 'Example: consecutive powers of two.'],
  'edge-adjacent': ['powers', 'Example: neighbours with no shared bit.'],
  'edge-high-bit': ['highBit', 'Example: the value 31 among larger neighbours.'],
  'edge-several-drops': ['multiDrop', 'Example: one value clashes with several earlier values.'],
  'edge-far-share': ['sharedBit', 'Example: the last value clashes with the first.'],
  'edge-recovery': ['sharedBit', 'Example: the window resumes after a clash.'],
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with a nums array. Output: the length of the longest nice subarray.</p>
    <ExampleRow values={run?.input?.nums ?? []} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'window-rule') return <>
    <p>A nice subarray has no shared set bit between any two of its values.</p>
    <ExampleRow values={edgeExamples.powers} />
  </>;
  if (EDGE_VIEW[id]) {
    const [example, label] = EDGE_VIEW[id];
    return <>
      <p>{label}</p>
      <ExampleRow values={edgeExamples[example]} />
    </>;
  }
  if (id === 'or-mask' || id === 'xor-removal' || id === 'conflict-check') return <>
    <p>The mask is the OR of the window. Example values:</p>
    <ExampleRow values={edgeExamples.sharedBit} />
  </>;
  if (id === 'pairwise-check' || id === 'restart-from-each-start' || id === 'sliding-window-or' || id === 'chosen-window') return <p>{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'shrink-window' || id === 'grow-window' || id === 'return-result') return <p role="status">{beat?.narration ?? scene.title}</p>;
  return null;
}
