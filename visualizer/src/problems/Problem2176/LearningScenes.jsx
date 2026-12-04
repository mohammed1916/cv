// Scenes for the guided story. Edge-case scenes show a worked pair table; implementation scenes draw from the trace beat.
import { edgeExamples, examplePairs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Lists the pairs the scan visits for one example, with the verdict for each.
function PairTable({ example }) {
  const { pairs, result } = examplePairs(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ ...row, fontFamily: 'monospace' }}>nums {JSON.stringify(example.nums)} · k = {example.k}</div>
    {pairs.length === 0 && <em>no pairs with i &lt; j</em>}
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, margin: 0 }} aria-label="Pairs checked">
      {pairs.map(pair => <li key={`${pair.i}-${pair.j}`} style={chip}>
        ({pair.i}, {pair.j}) · {pair.same ? 'equal' : 'different'} · {pair.i * pair.j} {pair.divisible ? 'divisible' : 'not divisible'} by {example.k} → {pair.counts ? 'counts' : 'skip'}
      </li>)}
    </ul>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.i >= 0 && <small>pair (i, j) = ({step.i}, {step.j}) · nums[i] = {step.nums[step.i]}, nums[j] = {step.nums[step.j]} · k = {step.k}</small>}
    <output aria-label="Pairs counted">{`Pairs counted so far: ${step.ans}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array of integers from 1 to 9 and an integer k, given as JSON. Output: the number of pairs i &lt; j with equal values and i * j divisible by k.</p>
    {run && <PairTable example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'rule-equal-divisible') return <>
    <p>A pair counts only when both tests pass: equal values, and an index product divisible by k.</p>
    <PairTable example={edgeExamples.nonDivisible} />
  </>;
  if (id === 'edge-empty-rejected') return <p role="note">An empty array is rejected by the input check. The scan needs at least one value.</p>;
  if (id === 'edge-pair-order') return <p>Each unordered pair is visited once, with the earlier index first.</p>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen strategy scans every pair once, testing equal values and then the index product.</p>
    <PairTable example={edgeExamples.kLarger} />
  </>;
  if (id === 'pairwise-scan' || id === 'group-by-value' || id === 'skip-distinct-values' || id === 'equal-values-first' || id === 'index-product-test' || id === 'zero-index-pairs') {
    return <PairTable example={edgeExamples.indexZero} />;
  }
  const example = {
    'edge-single-element': edgeExamples.single, 'edge-distinct-values': edgeExamples.distinct,
    'edge-index-zero': edgeExamples.indexZero, 'edge-divisor-one': edgeExamples.divisorOne,
    'edge-non-divisible-product': edgeExamples.nonDivisible, 'edge-k-larger-than-products': edgeExamples.kLarger,
  }[id];
  if (example) return <>
    <p>Example from this edge case:</p>
    <PairTable example={example} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'phase-start' || id === 'phase-done') return <output aria-label="Pairs counted">{`Pairs counted so far: ${run ? (id === 'phase-done' ? run.result : 0) : 0}`}</output>;
  return null;
}
