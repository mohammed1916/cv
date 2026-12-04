// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, tally } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function CountRow({ values }) {
  const { counts, clash, unique } = tally(values);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {counts.map(([value, count]) => <span key={value} style={chip}>{value} × {count}</span>)}
    </div>
    <output aria-label="Answer for this example">{unique ? 'Counts are unique → true' : `${clash.first} and ${clash.second} both occur ${clash.count} time(s) → false`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { counts = [], claimed = [], value, position, count, clash } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {value !== undefined && value !== null && <small>value {value}{position !== undefined && position !== null ? ` at position ${position}` : ''}{count !== undefined && count !== null ? ` · count ${count}` : ''}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Map of counts">
      {counts.length ? counts.map(row => <span key={row.value} style={chip}>{row.value} → {row.count}</span>) : <em>empty map</em>}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Claimed counts">
      {claimed.length ? claimed.map(row => <span key={row.count} style={chip}>{row.count} ← {row.value}</span>) : <em>no counts claimed</em>}
    </div>
    {clash !== undefined && clash !== null && <output aria-label="Clash">{`Count ${count} is already claimed by value ${clash}.`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of up to 40 integers between -1000 and 1000, given as JSON. Output: true or false.</p>
    <CountRow values={run.input.arr} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'occurrence-rule') return <>
    <p>Each distinct value gets one count. Repeated occurrences add to the same count.</p>
    <CountRow values={run.input.arr} />
  </>;
  if (id === 'clash-rule') return <>
    <p>Two values with the same count are a clash. Equal counts from one value alone are not a clash.</p>
    <CountRow values={edgeExamples.clash} />
  </>;
  if (id === 'edge-single-value') return <>
    <p>Example: the array has one value. Its count is the only count, so it is unique.</p>
    <CountRow values={edgeExamples.single} />
  </>;
  if (id === 'edge-zero-negative') return <>
    <p>Example: zero and negative numbers are counted like any other value.</p>
    <CountRow values={edgeExamples.zeroNegative} />
  </>;
  if (id === 'edge-clash') return <>
    <p>Example: two values share a count, so the answer is false.</p>
    <CountRow values={edgeExamples.clash} />
  </>;
  if (id === 'edge-empty') return <p role="note">An empty array is rejected by the input check. The answer needs at least one value.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'clash-return') return <p role="status">This input has no clash, so the return false step does not run.</p>;
  return null;
}
