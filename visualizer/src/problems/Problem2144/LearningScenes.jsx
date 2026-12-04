// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from trace frames.
import { edgeExamples, split } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (role) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: role === 'free' ? '2px dashed var(--text)' : '1px solid var(--border)',
  background: role === 'free' ? 'color-mix(in srgb, var(--primary) 20%, transparent)' : 'var(--surface2)',
});

// Costs in sorted order, each marked paid or free, with the answer.
function SplitRow({ cost }) {
  const { sorted, free, total } = split(cost);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sorted.map((value, i) => <span key={i} style={chip(free.includes(value) && (i + 1) % 3 === 0 ? 'free' : 'paid')}>
        {value} {(i + 1) % 3 === 0 ? '(free)' : '(paid)'}
      </span>)}
    </div>
    <output aria-label="Minimum cost for this example">{`Minimum cost: ${total}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of candy costs, 1 to 100 integers from 1 to 100. Output: one number, the least total to buy every candy.</p>
    <SplitRow cost={run.input.cost} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current costs, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'cost-rule') return <>
    <p>Sort the costs from highest to lowest. In each group of three, the first two are paid and the third is free.</p>
    <SplitRow cost={edgeExamples.third} />
  </>;
  if (id === 'edge-single-candy') return <>
    <p>Example: one candy costs 5. There is no third candy, so nothing is free.</p>
    <SplitRow cost={edgeExamples.single} />
  </>;
  if (id === 'edge-two-candies') return <>
    <p>Example: two candies, 4 and 9. Neither can be the third of a group, so both are paid.</p>
    <SplitRow cost={edgeExamples.pair} />
  </>;
  if (id === 'edge-third-free') return <>
    <p>Example: costs 10, 3 and 7. The cheapest candy, 3, is the free one.</p>
    <SplitRow cost={edgeExamples.third} />
  </>;
  if (id === 'edge-unsorted') return <>
    <p>Example: costs 1, 8, 2 and 9 arrive in this order. Sorting gives 9, 8, 2, 1 before the groups are formed.</p>
    <SplitRow cost={edgeExamples.unsorted} />
  </>;
  if (id === 'edge-remainder') return <>
    <p>Example: four candies. The first three form a group and the last candy is left over, so it is paid.</p>
    <SplitRow cost={edgeExamples.unsorted} />
  </>;
  if (id === 'edge-equal-costs') return <>
    <p>Example: six candies that all cost 6. Every third candy is free, so two are free.</p>
    <SplitRow cost={edgeExamples.equal} />
  </>;
  if (id === 'edge-repeated-groups') return <>
    <p>Example: six equal candies form two full groups. Each group frees one candy.</p>
    <SplitRow cost={edgeExamples.equal} />
  </>;
  if (id === 'edge-large-values') return <>
    <p>Example: costs 100, 1 and 1. The large candy is paid, and the free one is the last 1.</p>
    <SplitRow cost={edgeExamples.large} />
  </>;
  if (beat?.step) {
    const { step } = beat;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{step.message}</strong></p>
      <small>Running total: {step.total}</small>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Costs in sorted order">
        {step.sorted.map((value, i) => <span key={i} style={chip(step.free.includes(i) ? 'free' : 'paid')}>{value}</span>)}
      </div>
    </div>;
  }
  return null;
}
