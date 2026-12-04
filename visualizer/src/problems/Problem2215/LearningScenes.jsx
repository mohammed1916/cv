// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, answerOf, formatPair, formatList } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Both input arrays as chips, then the answer pair for them.
function PairView({ nums1, nums2 }) {
  const answer = answerOf({ nums1, nums2 });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="First array"><small>nums1</small>{nums1.map((v, i) => <span key={`a${i}`} style={chip}>{v}</span>)}</div>
    <div style={row} aria-label="Second array"><small>nums2</small>{nums2.map((v, i) => <span key={`b${i}`} style={chip}>{v}</span>)}</div>
    <output aria-label="Answer for this example">{`only in nums1: ${formatList(answer[0])} · only in nums2: ${formatList(answer[1])}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the sets and the difference lists after this step.
function StepState({ step }) {
  const { set1 = [], set2 = [], only1 = [], only2 = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Distinct values"><small>nums1 set</small>{set1.map(v => <span key={`s1-${v}`} style={chip}>{v}</span>)}</div>
    <div style={row} aria-label="Distinct values of nums2"><small>nums2 set</small>{set2.map(v => <span key={`s2-${v}`} style={chip}>{v}</span>)}</div>
    <output aria-label="Difference lists">{`only in nums1: ${formatList(only1)} · only in nums2: ${formatList(only2)}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two arrays of 1 to 10 integers from 0 to 9, given as JSON. Output: a pair of lists.</p>
    {run && <PairView nums1={run.input.nums1} nums2={run.input.nums2} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected pair is:</p>
    {run && <output aria-label="Expected answer">{formatPair(run.result)}</output>}
  </>;
  if (id === 'membership-rule') return <>
    <p>Only presence matters. The example below keeps 4 in the first list and 2 in the second; shared values are left out.</p>
    <PairView {...edgeExamples.boundary} />
  </>;
  if (id === 'distinct-values') return <>
    <p>Repeated values collapse into one entry each.</p>
    <PairView {...edgeExamples.repeats} />
  </>;
  if (id === 'membership-check') return <>
    <p>Each distinct value is tested against the other array's set.</p>
    <PairView {...edgeExamples.boundary} />
  </>;
  if (id === 'two-lists-mirror') return <>
    <p>The two lists mirror each other: each keeps only what the other array lacks.</p>
    <PairView {...edgeExamples.disjoint} />
  </>;
  if (id.startsWith('edge-')) return <>
    <p>Edge case, with an authored example:</p>
    <PairView {...edgeExamples[{
      'edge-identical': 'identical', 'edge-disjoint': 'disjoint', 'edge-subset': 'subset', 'edge-single-value': 'single',
      'edge-repeats': 'repeats', 'edge-shared-values': 'boundary', 'edge-boundary-values': 'boundary', 'edge-output-order': 'repeats',
    }[id]]} />
  </>;
  if (id === 'nested-scan' || id === 'sorted-two-pointer' || id === 'hash-sets') return <p>{beat?.narration}</p>;
  if (id === 'chosen-approach') return <p><strong>Selected:</strong> hash sets, one read per array and quick membership tests.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration}</p>;
}
