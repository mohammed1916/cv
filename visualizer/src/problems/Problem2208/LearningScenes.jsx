// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, narrationFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an example's values and the operation count the trace produces for them.
function ExampleRow({ nums }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Halvings needed: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Heap values">
      {step.heap.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <small>removed {step.removed} of {step.need} needed · operations {step.ops}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 8 integers, each from 1 to 20. Output: the fewest halving operations.</p>
    <ExampleRow nums={run?.input?.nums ?? edgeExamples.dominant} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? '')}</output>
  </>;
  if (id === 'halve-rule') return <>
    <p>One operation halves a single value. The target is at least half of the original sum.</p>
    <ExampleRow nums={edgeExamples.dominant} />
  </>;
  if (id === 'edge-single-value') return <>
    <p>Example: a single value. Halving it removes exactly half of the sum.</p>
    <ExampleRow nums={edgeExamples.single} />
  </>;
  if (id === 'edge-equal-values') return <>
    <p>Example: two equal values. The largest one is halved first, then the other.</p>
    <ExampleRow nums={edgeExamples.equalPair} />
  </>;
  if (id === 'edge-dominant-value') return <>
    <p>Example: one large value and two small ones. One halving of the large value is not enough.</p>
    <ExampleRow nums={edgeExamples.dominant} />
  </>;
  if (id === 'edge-exact-half') return <>
    <p>Example: three equal values, where the target is reached exactly.</p>
    <ExampleRow nums={edgeExamples.exactHalf} />
  </>;
  if (id === 'edge-repeated-halving') return <>
    <p>Example: one value is halved twice in a row.</p>
    <ExampleRow nums={edgeExamples.repeated} />
  </>;
  if (id === 'edge-fractional-halves') return <>
    <p>Example: odd values produce halves with a fraction.</p>
    <ExampleRow nums={edgeExamples.spread} />
  </>;
  if (id === 'edge-size-cap') return <p role="note">The visualizer caps the array at 8 values. With eight 20s, every halving removes 10, so eight operations are needed.</p>;
  if (id === 'edge-out-of-range') return <p role="note">Empty arrays, values outside 1 to 20, and arrays longer than 8 are rejected by the input check.</p>;
  if (id === 'chosen-strategy') return <p>The chosen method is a max-heap that always halves the largest current value.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  const text = narrationFor(id);
  return text ? <p>{text}</p> : null;
}
