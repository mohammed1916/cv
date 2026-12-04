// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples, edgeSceneExamples, consecutive } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Teaching example: the values, their span, and the answer they produce.
function SpanRow({ values }) {
  const distinct = new Set(values).size === values.length;
  const low = Math.min(...values);
  const high = Math.max(...values);
  const span = high - low + 1;
  const answer = consecutive(values);
  const reason = answer ? 'Distinct and no gaps → true' : (distinct ? `Span ${span} does not match ${values.length} values → false` : 'A value repeats → false');
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>
    <small>smallest {low} · largest {high} · span {span} · {values.length} values</small>
    <output aria-label="Answer for this example">{reason}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { seen = [], mi, mx, at, result, message } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{message}</strong></p>
    {at !== undefined && at !== null && at >= 0 && <small>index {at}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Seen values">
      {seen.length ? seen.map(value => <span key={value} style={chip}>{value}</span>) : <em>nothing seen yet</em>}
    </div>
    {mi !== null && mi !== undefined && <small>smallest {mi} · largest {mx}</small>}
    {result !== null && result !== undefined && <output aria-label="Result">{`Result: ${result ? 'true' : 'false'}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: an object with an nums array. Output: true or false.</p>
    {run && <SpanRow values={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>}
  </>;
  if (id === 'distinct-span-rule') return <>
    <p>Both conditions must hold. The example has distinct values, and its span matches the count.</p>
    <SpanRow values={edgeExamples.zeroStart} />
  </>;
  if (edgeSceneExamples[id]) return <>
    <p>Example with an authored input:</p>
    <SpanRow values={edgeExamples[edgeSceneExamples[id]]} />
  </>;
  if (id === 'edge-two-adjacent') return <p role="note">Two adjacent values such as 5 and 6 need no special case.</p>;
  if (id === 'edge-empty') return <p role="note">An empty array is rejected by the input check. The answer needs at least one value.</p>;
  if (id === 'repeat-return') return <p role="status">This input has no repeat, so the return false step does not run.</p>;
  return null;
}
