// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an input as node chips with its twin pairs underneath, then the answer the trace gives for it.
function Example({ values, label }) {
  const { result, frames } = buildTrace({ values });
  const pairs = [];
  for (let i = 0; i < Math.floor(values.length / 2); i++) {
    pairs.push({ left: values[i], right: values[values.length - 1 - i], sum: values[i] + values[values.length - 1 - i] });
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, margin: 0 }}>
      {pairs.map(pair => <li key={`${pair.left}-${pair.right}`} style={{ fontFamily: 'monospace' }}>{pair.left} + {pair.right} = {pair.sum}</li>)}
    </ul>
    <output aria-label="Answer for this example">{`Largest twin sum: ${result}`}</output>
    <small style={{ color: 'var(--text-dim)' }}>{`${frames.length} trace frames`}</small>
  </div>;
}

// Trace beat for the implementation scenes: the pointers and the running best after this operation.
function StepState({ step }) {
  const { l, r, sum, best, pairs = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {l >= 0 && <small>l at position {l} · r at position {r}</small>}
    {sum !== null && sum !== undefined && <small>twin sum {sum}</small>}
    <small aria-label="Best so far">best {best}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Twin pairs visited">
      {pairs.length ? pairs.map((pair, index) => <span key={index} style={chip}>{pair.left} + {pair.right} = {pair.sum}</span>) : <em>no pairs visited yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: the node values in order as a JSON array of even length, from 2 to 40 nodes. Output: one number, the largest twin sum.</p>
    {run && <Example values={run.input.values} label="Input nodes" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'twin-rule') return <>
    <p>Node i and node n minus 1 minus i are twins. Each pair is added once, and every node is in exactly one pair.</p>
    {run && <Example values={run.input.values} label="Twin layout" />}
  </>;
  if (id === 'edge-two-nodes') return <>
    <p>Example: a list with two nodes has one twin pair, so its sum is the whole answer.</p>
    <Example values={edgeExamples.twoNodes} label="Two-node example" />
  </>;
  if (id === 'edge-repeated-values') return <>
    <p>Example: equal values are still separate twin pairs, because each pair has its own positions.</p>
    <Example values={edgeExamples.repeated} label="Repeated-value example" />
  </>;
  if (id === 'edge-outermost-pair') return <>
    <p>Example: the outermost pair holds the largest sum in this list, and the scan still checks every inner pair.</p>
    <Example values={edgeExamples.outermost} label="Outermost-pair example" />
  </>;
  if (id === 'edge-inner-pair') return <>
    <p>Example: the inner pair of 9 and 9 beats the outer pair, so the best value must be kept across all pairs.</p>
    <Example values={edgeExamples.innerBest} label="Inner-pair example" />
  </>;
  if (id === 'edge-maximum-values') return <>
    <p>Example: node values up to 100000 give a twin sum up to 200000, which is still a plain integer.</p>
    <Example values={edgeExamples.maximum} label="Maximum-value example" />
  </>;
  if (id === 'edge-all-minimum') return <>
    <p>Example: when every node is 1, every twin sum is 2, so the answer is 2.</p>
    <Example values={edgeExamples.allMinimum} label="All-minimum example" />
  </>;
  if (id === 'edge-odd-length') return <p role="note">An odd number of nodes leaves a middle node without a twin. The input check rejects it before any step runs.</p>;
  if (id === 'edge-longest-list') return <>
    <p>Example: the longest allowed list has 40 nodes, so the walk takes at most 20 paired steps.</p>
    <output aria-label="Longest-list answer">{`Largest twin sum: ${buildTrace({ values: Array.from({ length: 40 }, (_, i) => i + 1) }).result}`}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
