// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace phases.
import { edgeExamples, tally } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function CountRow({ values }) {
  const { counts, odd, unique } = tally(values);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {counts.map(([value, count]) => <span key={value} style={chip}>{value} × {count}</span>)}
    </div>
    <output aria-label="Answer for this example">{unique ? 'Every count is even → true' : `Value ${odd.value} occurs ${odd.count} time(s), which is odd → false`}</output>
  </div>;
}

// Implementation beat: the state after this trace step.
function StepState({ step }) {
  const counts = [...(step.counts ?? new Map()).entries()];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Counts so far">
      {counts.length ? counts.map(([value, count]) => <span key={value} style={chip}>{value} → {count}</span>) : <em>no counts yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of an even number of integers, from 1 to 9, with at most 16 values. Output: true or false.</p>
    <CountRow values={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'pair-rule') return <>
    <p>Each pair must hold two equal values. In this example, the two 7s form the only pair.</p>
    <CountRow values={edgeExamples.smallestPair} />
  </>;
  if (id === 'edge-smallest-pair') return <>
    <p>Example: the smallest valid input is one pair of equal values.</p>
    <CountRow values={edgeExamples.smallestPair} />
  </>;
  if (id === 'edge-many-pairs-one-value') return <>
    <p>Example: six copies of one value make three pairs.</p>
    <CountRow values={edgeExamples.manyPairs} />
  </>;
  if (id === 'edge-even-length-odd-count') return <>
    <p>Example: the length is even, but the value 3 occurs an odd number of times.</p>
    <CountRow values={edgeExamples.oddCount} />
  </>;
  if (id === 'edge-all-distinct') return <>
    <p>Example: every value is different, so every count is one.</p>
    <CountRow values={edgeExamples.allDistinct} />
  </>;
  if (id === 'edge-value-bounds') return <>
    <p>Example: the smallest and largest allowed values each occur twice.</p>
    <CountRow values={edgeExamples.bounds} />
  </>;
  if (id === 'edge-two-odd-counts') return <>
    <p>Example: two values have odd counts, and one of them is enough to decide the answer.</p>
    <CountRow values={edgeExamples.twoOdd} />
  </>;
  if (id === 'edge-maximum-length') return <p role="note">The input check accepts up to 16 values. The parity rule is the same for a long array, only with more counts to check.</p>;
  if (id === 'edge-odd-length-rejected') return <p role="note">An odd number of values is rejected by the input check, so there is no pairing to test.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
