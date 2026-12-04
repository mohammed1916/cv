// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeInputFor, expectedResults } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  borderRadius: 6, background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
});

const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function Values({ label, values, active = -1, marks = {} }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{label}</small>
    <div style={row} aria-label={label}>
      {values.map((value, index) => <span key={index} style={chip(index === active)} data-index={index}>
        {value === null ? '·' : value}{marks[index] ? <small> {marks[index]}</small> : null}
      </span>)}
    </div>
  </div>;
}

// Input and answer for one authored example.
function Example({ nums }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <Values label="Input" values={nums} />
    <Values label="Output" values={result} />
  </div>;
}

// Trace beat for implementation scenes: the state after this operation.
function StepState({ step }) {
  const { result = [], p, q, i } = step;
  const marks = {};
  if (p < result.length) marks[p] = marks[p] ? `${marks[p]} p` : 'p';
  if (q < result.length) marks[q] = marks[q] ? `${marks[q]} q` : 'q';
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {i >= 0 && <small>reading index {i}</small>}
    <Values label="Output (p: even pointer, q: odd pointer)" values={result} marks={marks} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: an even-length array of non-zero integers with equally many positives and negatives. Output: the same values, rearranged.</p>
    {run?.input?.nums ? <Example nums={run.input.nums} /> : <Example nums={edgeExamples.negativesFirst} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? run.result.join(', ') : expectedResults.negativesFirst.join(', ')}</output>
  </>;
  if (id === 'sign-rule') return <>
    <p>The sign decides the slot. Positives fill even indices and negatives fill odd indices.</p>
    <Example nums={edgeExamples.negativesFirst} />
  </>;
  if (id === 'even-odd-slots') return <>
    <p>Slots 0, 2, 4 take positives; slots 1, 3, 5 take negatives.</p>
    <Values label="Slot labels" values={['+', '−', '+', '−', '+', '−']} />
  </>;
  if (id === 'pointers-keep-order') return <>
    <p>Each sign has its own pointer. The pointer moves forward by two, so the encounter order is kept.</p>
    <Example nums={edgeExamples.longRun} />
  </>;
  if (id === 'one-pass') return <p>One left-to-right pass places every value. No value is read twice.</p>;
  if (id === 'two-lists') return <p>Two lists are built first, then merged. The lists cost extra space before the final write.</p>;
  if (id === 'stable-sort') return <p>Sorting by sign with a stable sort keeps each group in order, but it costs more than a single pass.</p>;
  if (id === 'swap-in-place') return <p role="note">Swapping breaks encounter order, so this approach fails the requirement.</p>;
  if (id === 'chosen-strategy') return <>
    <p>Use two write pointers into one result array, filled in a single pass.</p>
    <Example nums={edgeExamples.alternating} />
  </>;
  if (edgeInputFor(id)) {
    const edge = edgeInputFor(id);
    return <>
      <p>Example input for this case:</p>
      <Example nums={edge.nums} />
    </>;
  }
  return null;
}
