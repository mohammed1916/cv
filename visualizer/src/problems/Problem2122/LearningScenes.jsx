// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

const EDGE_EXAMPLE = {
  'pairing-rule': 'pair',
  'edge-two-values': 'pair',
  'edge-repeated': 'repeated',
  'edge-failed-candidate': 'failedCandidate',
  'edge-unsorted': 'unsorted',
  'edge-odd-gap': 'oddGap',
  'edge-zero-gap': 'zeroGap',
};

// A small authored example with the original array that buildTrace recovers from it.
function ExampleAnswer({ name }) {
  const nums = edgeExamples[name];
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row}>{nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}</div>
    <output aria-label="Answer for this example">{result.length ? `Original: [${result.join(', ')}]` : 'Original: none'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { sorted = [], candidate, l, tries = [], result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Sorted observations">
      {sorted.map((value, i) => <span key={i} style={{ ...chip, outline: i === l ? '2px solid var(--text)' : 'none' }}>{value}</span>)}
    </div>
    {candidate !== null && candidate !== undefined && <small>candidate partner at index {candidate}</small>}
    <div style={row} aria-label="Tried gaps">
      {tries.length ? tries.map((row, i) => <span key={i} style={chip}>k = {row.k}: {row.outcome}</span>) : <em>no gap tried yet</em>}
    </div>
    {result && <output aria-label="Recovered array">{`Original: [${result.join(', ')}]`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an even-length list of integers from 1 to 1000. Output: the original array.</p>
    <div style={row}>{run.input.nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}</div>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected original array is:</p>
    <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration ?? ''}</p>
    <ExampleAnswer name={EDGE_EXAMPLE[id]} />
  </>;
  if (id === 'edge-max-value') return <p role="note">Values up to 1000 stay inside the input domain. The gap check and the sums remain integers.</p>;
  if (id === 'edge-empty') return <p role="note">An empty array is rejected by the input check. Two values are the smallest input that can recover anything.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'dead-end') return <p role="status">This input has no failing candidate, so the dead-end step does not run.</p>;
  return null;
}
