// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace beat.
import { edgeExamples, countWays } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-zero-budget': 'zeroBudget',
  'edge-both-too-expensive': 'bothTooExpensive',
  'edge-pens-too-expensive': 'onlyPencilsFit',
  'edge-equal-prices': 'equalPrices',
  'edge-pens-fill-budget': 'exactFit',
  'edge-pencils-fill-budget': 'exactFit',
  'edge-leftover-money': 'onlyPencilsFit',
  'edge-large-budget': 'cheapPencils',
};

function ExampleLine({ name }) {
  const example = edgeExamples[name];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example inputs">
      <span style={chip}>total {example.total}</span><span style={chip}>pen {example.cost1}</span><span style={chip}>pencil {example.cost2}</span>
    </div>
    <output aria-label="Answer for this example">{`ways ${countWays(example)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function TraceBeat({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.pens >= 0 && <small>pens {step.pens} · money left {step.left} · pencil choices {step.pencils}</small>}
    <output aria-label="Running total">{`ways ${step.ways}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with total, cost1 and cost2, all whole numbers from 1 to 30. Output: how many ways there are to spend at most total on pens (cost1) and pencils (cost2).</p>
    {run && <small aria-label="Current input">{`total ${run.input.total} · pen ${run.input.cost1} · pencil ${run.input.cost2}`}</small>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'rule-count-pairs') return <>
    <p>A way is an exact pair of counts whose total price fits the budget. Different pairs are different ways, even when the prices are equal.</p>
    <ExampleLine name="equalPrices" />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example with an edge case in mind: the counts below show how the answer is reached.</p>
    <ExampleLine name={EDGE_EXAMPLE[id]} />
  </>;
  if (id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-strategy') return <p>{beat?.narration}</p>;
  if (beat?.step) return <TraceBeat step={beat.step} />;
  return null;
}
