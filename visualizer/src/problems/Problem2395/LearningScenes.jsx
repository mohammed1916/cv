// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace phase.
import { edgeExamples, adjacentPairs, firstRepeat } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// The values, with each adjacent pair and its sum. A repeated sum is highlighted.
function PairRow({ nums }) {
  const pairs = adjacentPairs(nums);
  const repeat = firstRepeat(nums);
  const repeated = new Set(repeat ? [repeat.first, repeat.second] : []);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Values">
      {nums.map((value, index) => <span key={index} style={chip()}>{value}</span>)}
    </div>
    <ul aria-label="Adjacent pairs" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {pairs.length === 0 && <li><em>no pairs</em></li>}
      {pairs.map(({ start, sum }) => <li key={start} style={chip(repeated.has(start))}>
        pair {start}: sum {sum}
      </li>)}
    </ul>
  </div>;
}

function Answer({ nums }) {
  const repeat = firstRepeat(nums);
  return <output aria-label="Answer for this example">
    {repeat ? `Pairs ${repeat.first} and ${repeat.second} both sum to ${repeat.sum} → true` : 'No two pairs share a sum → false'}
  </output>;
}

// Trace beat for the implementation scenes: the map of sums after this operation.
function StepState({ step }) {
  const sums = step.sums ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.current !== null && step.current !== undefined && <small>current sum {step.current}{step.i >= 0 ? ` at pair ${step.i}` : ''}</small>}
    <table aria-label="Map of sums seen">
      <thead><tr><th scope="col">Sum</th><th scope="col">First start index</th></tr></thead>
      <tbody>{sums.length ? sums.map(([sum, index]) => <tr key={sum}><td>{sum}</td><td>{index}</td></tr>) : <tr><td colSpan={2}><em>empty map</em></td></tr>}</tbody>
    </table>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const nums = run?.input?.nums ?? edgeExamples.distinctSums;
  if (id === 'input-output') return <>
    <p>Input: an object with nums, an array of 2 to 12 integers from -9 to 9. Output: true or false.</p>
    <PairRow nums={nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'pair-rule') return <>
    <p>Each length-two subarray is one adjacent pair. Pairs that start at different positions are different subarrays, even when they overlap.</p>
    <PairRow nums={edgeExamples.overlap} />
  </>;
  if (id === 'edge-two-values') return <>
    <p>Example: the array has two values, so it has exactly one pair. There is nothing to match it against.</p>
    <PairRow nums={edgeExamples.twoValues} /><Answer nums={edgeExamples.twoValues} />
  </>;
  if (id === 'edge-overlap') return <>
    <p>Example: the pairs at positions 0 and 1 share the middle value, yet they are different subarrays.</p>
    <PairRow nums={edgeExamples.overlap} /><Answer nums={edgeExamples.overlap} />
  </>;
  if (id === 'edge-zero-negative') return <>
    <p>Example: zero and negative values are ordinary numbers, so their sums are compared like any others.</p>
    <PairRow nums={edgeExamples.zeroNegative} /><Answer nums={edgeExamples.zeroNegative} />
  </>;
  if (id === 'edge-distinct-sums') return <>
    <p>Example: every adjacent sum is different, so the scan never finds a repeat.</p>
    <PairRow nums={edgeExamples.distinctSums} /><Answer nums={edgeExamples.distinctSums} />
  </>;
  if (id === 'edge-separated-match') return <>
    <p>Example: the first and last pairs do not overlap, and their sums match.</p>
    <PairRow nums={edgeExamples.separatedMatch} /><Answer nums={edgeExamples.separatedMatch} />
  </>;
  if (id === 'edge-long-run') return <>
    <p>Example: a longer array with nine pairs, all with different sums.</p>
    <PairRow nums={edgeExamples.longRun} /><Answer nums={edgeExamples.longRun} />
  </>;
  if (id === 'edge-value-bounds') return <p role="note">Each value is between -9 and 9, so each pair sum is between -18 and 18. The parser rejects any value outside that range.</p>;
  if (id === 'edge-short-input') return <p role="note">An array with one value has no pair. The input check rejects it, so no step runs.</p>;
  if (id === 'pair-sum') return <>
    <p>Write each adjacent pair as one sum. The question becomes whether any sum appears twice.</p>
    <PairRow nums={nums} />
  </>;
  if (id === 'remember-first') return <>
    <p>A map from sum to the first start index lets a repeat point back to the earlier pair.</p>
    <PairRow nums={nums} />
  </>;
  if (id === 'stop-early') return <>
    <p>The first repeated sum settles the answer as true, so the scan does not need to continue.</p>
    <Answer nums={nums} />
  </>;
  if (id === 'all-pairs') return <p>Comparing every pair of pairs is correct and takes O(n squared) comparisons.</p>;
  if (id === 'sort-sums') return <p>Sorting the sums puts equal sums next to each other, at the cost of O(n log n) work.</p>;
  if (id === 'hash-first') return <p>A single scan with a map finds the first repeat in O(n) expected time.</p>;
  if (id === 'chosen-strategy') return <p>The map approach is the one shown in the implementation stage.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'match-found') return <p role="status">No two pairs in this input share a sum, so this step does not run.</p>;
  return null;
}
