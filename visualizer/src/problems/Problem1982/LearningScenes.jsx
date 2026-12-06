// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, recoverExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The sums of one example, with each sum that uses the guessed element shown beside its partner.
function SumList({ sums, guess }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Subset sums">
    {sums.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    {guess !== undefined && <small style={{ width: '100%', textAlign: 'center' }}>partners differ by {guess}</small>}
  </div>;
}

function Answer({ label, result }) {
  return <output aria-label={label}>{`Recovered array: [${result.join(', ')}]`}</output>;
}

// For a guess x, each remaining sum s is drawn beside its partner s + x. A missing partner marks the guess as failing.
function PairView({ remaining, x }) {
  const counts = new Map();
  for (const value of remaining) counts.set(value, (counts.get(value) ?? 0) + 1);
  const rows = [...counts.keys()].sort((a, b) => (x > 0 ? a - b : b - a));
  return <div aria-label="Pairs for the guess" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    {rows.map(value => {
      const partnerCount = counts.get(value + x) ?? 0;
      const ok = partnerCount > 0;
      return <div key={value} style={{ display: 'flex', gap: 6, alignItems: 'center', fontFamily: 'monospace' }}>
        <span style={{ ...chip, opacity: ok ? 1 : 0.5 }}>{value}</span>
        <span aria-hidden="true">{ok ? '↔' : '✕'}</span>
        <span style={{ ...chip, opacity: ok ? 1 : 0.5 }}>{value + x}</span>
        <small>{`×${counts.get(value)}`}{ok ? '' : ' no partner'}</small>
      </div>;
    })}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { remaining = [], x = null, half = [], chosen = [], status = '' } = step.snapshot ?? {};
  const showPairs = x !== null && x !== 0 && remaining.length > 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {x !== null && <small>guess x = {x}{status ? ` · ${status}` : ''}</small>}
    {showPairs ? <PairView remaining={remaining} x={x} /> : <div style={row} aria-label="Remaining sums">
      {remaining.length ? remaining.map((value, i) => <span key={i} style={chip}>{value}</span>) : <em>no sums left</em>}
    </div>}
    {half.length > 0 && <div style={row} aria-label="Half for the other elements">{half.map((value, i) => <span key={i} style={chip}>{value}</span>)}</div>}
    {chosen.length > 0 && <output aria-label="Accepted elements">{`Accepted so far: [${chosen.join(', ')}]`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: the count n and all 2^n subset sums as JSON. Output: one array whose subset sums are exactly those values.</p>
    {run && <SumList sums={run.input.sums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the recovered array is:</p>
    {run && <Answer label="Expected answer" result={run.result} />}
  </>;
  if (id === 'rule-pairs') return <>
    <p>Take the array [3, -2]. Its sums are 0, 3, -2 and 1. Pairing sums that differ by 3 gives (0, 3) and (-2, 1).</p>
    <SumList sums={[0, 3, -2, 1]} guess={3} />
  </>;
  if (id === 'rule-any-answer') return <>
    <p>Reordering the recovered elements keeps every subset sum the same, so the visual shows one valid order.</p>
    {run && <Answer label="Recovered order" result={run.result} />}
  </>;
  if (id === 'rule-zero-sum') return <>
    <p>The empty subset sums to 0, so the input must include 0. An input without 0 is rejected before any step runs.</p>
    {run && <SumList sums={run.input.sums} />}
  </>;
  if (id === 'rule-size') return <>
    <p>An array of n elements has 2^n subsets, so the input must list exactly 2^n sums.</p>
    {run && <output aria-label="Sum count check">{`n = ${run.input.n}: ${run.input.sums.length} sums, which is 2^${run.input.n}.`}</output>}
  </>;
  if (id === 'rule-limits') return <p role="note">The visual accepts n from 1 to 8, and each sum must be a whole number between -10000 and 10000.</p>;
  if (id === 'edge-zero-elements') {
    const example = edgeExamples.zeros;
    return <>
      <p>Example: three elements that are all zero. Every subset sum is 0, so there are eight zeros in the input.</p>
      <SumList sums={example.sums} />
      <Answer label="Zero example answer" result={recoverExample(example)} />
    </>;
  }
  if (id === 'edge-negative-elements') {
    const example = edgeExamples.negative;
    return <>
      <p>Example: the elements are -2 and 3. Sums are paired as value and value + x, and the larger value of each pair is kept for the half.</p>
      <SumList sums={example.sums} guess={-2} />
      <Answer label="Negative example answer" result={recoverExample(example)} />
    </>;
  }
  if (id === 'edge-repeated-elements') {
    const example = edgeExamples.repeated;
    return <>
      <p>Example: two equal elements of 2. The sum 2 appears twice, and both copies are kept in the answer.</p>
      <SumList sums={example.sums} />
      <Answer label="Repeated example answer" result={recoverExample(example)} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
