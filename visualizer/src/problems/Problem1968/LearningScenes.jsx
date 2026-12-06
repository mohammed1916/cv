// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswers } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// A small example: the input values, then the arrangement the trace produces for them.
function ExampleResult({ label, input, output }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{label}</small>
    <div style={row} aria-label="Example input">{input.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <output aria-label="Example result">{`result: ${output.join(', ')}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the sorted values with the halves, and the result so far.
// Pointer labels sit under the sorted cell they name: "low" for the lower-half read, "high" for the upper-half read.
const pointerCell = { minWidth: 40, textAlign: 'center', fontSize: 11, height: 16 };
function StepState({ step, beat }) {
  const { sorted = [], half = 0, ans = [], low = -1, high = -1 } = step;
  const slot = { ...chip, minWidth: 40, textAlign: 'center' };
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{beat?.title ?? step.phase}</strong></p>
    <small>Sorted index: the lower half is positions 0 to {half - 1}; the upper half starts at {half}.</small>
    <div style={row} aria-label="Sorted values split at the midpoint">
      {sorted.map((v, i) => <span key={i} style={{ ...slot, background: i < half ? 'color-mix(in srgb, var(--primary) 14%, var(--surface2))' : 'color-mix(in srgb, var(--success, #16a34a) 14%, var(--surface2))', outline: i === low || i === high ? '2px solid var(--primary)' : 'none' }}>{v}</span>)}
    </div>
    <div style={row} aria-label="Read pointers">
      {sorted.map((_, i) => <span key={i} style={pointerCell}>{i === low ? 'low' : i === high ? 'high' : ''}</span>)}
    </div>
    <div style={row} aria-label="Result so far">
      {ans.length ? ans.map((v, i) => <span key={i} style={{ ...slot, background: i % 2 === 0 ? 'color-mix(in srgb, var(--primary) 8%, var(--surface2))' : 'color-mix(in srgb, var(--success, #16a34a) 8%, var(--surface2))' }}><small>{i}</small> {v}</span>) : <em>no values placed yet</em>}
    </div>
    <small>{step.message}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of distinct integers. Output: one rearranged array.</p>
    {run?.input?.nums && <div style={row} aria-label="Current input">{run.input.nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? run.result.join(', ') : 'no answer yet'}</output>
  </>;
  if (id === 'neighbour-rule') return <p>Check each interior value against the average of its two neighbours.</p>;
  if (id === 'edge-single-value') return <ExampleResult label="One value" input={edgeExamples.single} output={edgeAnswers.single} />;
  if (id === 'edge-two-values') return <ExampleResult label="Two values" input={edgeExamples.twoValues} output={edgeAnswers.twoValues} />;
  if (id === 'edge-three-values') return <ExampleResult label="Three values" input={edgeExamples.threeValues} output={edgeAnswers.threeValues} />;
  if (id === 'edge-odd-length') return <ExampleResult label="Odd length" input={edgeExamples.oddLength} output={edgeAnswers.oddLength} />;
  if (id === 'edge-negative-zero') return <ExampleResult label="Negative values and zero" input={edgeExamples.negativeZero} output={edgeAnswers.negativeZero} />;
  if (id === 'edge-sorted-input') return <ExampleResult label="Already sorted" input={edgeExamples.sortedInput} output={edgeAnswers.sortedInput} />;
  if (id === 'edge-duplicates') return <p role="note">Input [2,2] is rejected: the values must be distinct.</p>;
  if (id === 'edge-empty') return <p role="note">Input [] is rejected: at least one value is required.</p>;
  if (beat?.step) return <StepState step={beat.step} beat={beat} />;
  return null;
}
