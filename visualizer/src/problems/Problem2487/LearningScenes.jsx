// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, survivors } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (survives) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: survives ? '2px solid var(--text)' : '1px dashed var(--border)',
  background: survives ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  textDecoration: survives ? 'none' : 'line-through',
  opacity: survives ? 1 : 0.6,
});

// The list head first. Survivors are solid; nodes that a larger value to their right removes are dashed and struck through.
function ListRow({ values }) {
  const keep = values.map((value, i) => !values.slice(i + 1).some(later => later > value));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Linked list">
      {values.map((value, i) => <span key={i} style={chip(keep[i])}>{value}</span>)}
    </div>
    <output aria-label="Survivors">{`Kept: ${survivors(values).join(' -> ') || 'none'}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the stack after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'scan' && <small>value {step.value} at position {step.i}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stack of survivors">
      {step.kept.length ? step.kept.map((value, k) => <span key={`${k}-${value}`} style={chip(true)}>{value}</span>) : <em>empty stack</em>}
    </div>
    {step.removed?.length > 0 && <output aria-label="Removed">{`Popped: ${step.removed.join(', ')}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of 1 to 12 nodes, given as JSON with a values array, each value from 1 to 20. Output: the list with the removed nodes taken out.</p>
    <ListRow values={run.input.values} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the nodes that stay are the ones with no strictly larger value after them.</p>
    <ListRow values={run.input.values} />
  </>;
  if (id === 'removal-rule') return <>
    <p>A node leaves when a strictly larger value sits to its right. In the example below, dashed nodes have such a value and solid nodes do not.</p>
    <ListRow values={edgeExamples.mixed} />
  </>;
  if (id === 'edge-single-node') return <>
    <p>Example: a single node has nothing to its right, so it stays.</p>
    <ListRow values={edgeExamples.single} />
  </>;
  if (id === 'edge-equal-values') return <>
    <p>Example: equal values do not remove each other, so all three stay.</p>
    <ListRow values={edgeExamples.equal} />
  </>;
  if (id === 'edge-descending') return <>
    <p>Example: a descending list has no larger value after any node, so every node stays.</p>
    <ListRow values={edgeExamples.descending} />
  </>;
  if (id === 'edge-increasing') return <>
    <p>Example: in an increasing list every node has a larger value after it, so only the last node stays.</p>
    <ListRow values={edgeExamples.increasing} />
  </>;
  if (id === 'edge-repeated-maximum') return <>
    <p>Example: the largest value appears twice, and both copies stay. The smaller 3 is removed.</p>
    <ListRow values={edgeExamples.repeatedMaximum} />
  </>;
  if (id === 'edge-tail-survives') return <>
    <p>Example: the last node always stays, because nothing lies to its right.</p>
    <ListRow values={edgeExamples.mixed} />
  </>;
  if (id === 'edge-larger-clears-prefix') return <>
    <p>Example: the 6 removes the 5 and the 2 before it, since both are smaller and sit to its left.</p>
    <ListRow values={edgeExamples.mixed} />
  </>;
  if (id === 'edge-equal-no-removal') return <>
    <p>Example: the first 8 has an equal 8 to its right, which is not strictly larger, so it stays.</p>
    <ListRow values={edgeExamples.repeatedMaximum} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'pop-smaller') return <p role="status">No value in this input removes a smaller survivor, so this step does not run.</p>;
  return null;
}
