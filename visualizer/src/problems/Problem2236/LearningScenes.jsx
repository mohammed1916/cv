// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, checkTree } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A three-node tree: the root above its two children, with the sum shown under it.
function TreeExample({ values }) {
  const { sum, result } = checkTree(values);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip} aria-label="Root">root {values.root}</span>
    <div style={{ display: 'flex', gap: 24 }}>
      <span style={chip} aria-label="Left child">left {values.left}</span>
      <span style={chip} aria-label="Right child">right {values.right}</span>
    </div>
    <small>{`${values.left} + ${values.right} = ${sum}, root ${values.root}`}</small>
    <output aria-label="Answer for this example">{result ? 'Equal → true' : 'Not equal → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { root, left, right, sum, result } = step.snapshot ?? step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>{`root ${root} · left ${left} · right ${right}`}</small>
    <small>{sum === null || sum === undefined ? 'children not added yet' : `sum ${sum}`}</small>
    {result !== null && result !== undefined && <output aria-label="Result">{result ? 'true' : 'false'}</output>}
  </div>;
}

const EXAMPLE_SCENES = {
  'edge-near-match': 'near',
  'edge-signed-cancel': 'signedCancel',
  'edge-negative-children': 'negative',
  'edge-all-zeros': 'zeros',
  'edge-bounds': 'bounds',
  'edge-one-child-matches': 'oneMatch',
  'edge-child-order': 'signedCancel',
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with root, left and right, each an integer from -100 to 100. Output: true or false.</p>
    <TreeExample values={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (EXAMPLE_SCENES[id]) return <TreeExample values={edgeExamples[EXAMPLE_SCENES[id]]} />;
  if (id === 'edge-domain-limits') return <p role="note">A value outside -100 to 100 is rejected by the input check. No trace runs for a rejected input.</p>;
  if (id === 'exact-sum-rule') return <>
    <p>The check is root equal to left plus right, with no tolerance.</p>
    <TreeExample values={run.input} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
