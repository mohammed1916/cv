// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, EDGE_EXAMPLE, answerOf, PHASE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const lit = { ...chip, border: '2px solid var(--primary)', background: 'var(--primary-glow)' };

function IndexedValues({ nums, highlight = [] }) {
  return <div aria-label="Values by index" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {nums.map((v, i) => <span key={i} style={highlight.includes(i) ? lit : chip}>[{i}] {v}</span>)}
  </div>;
}

function ExampleAnswer({ nums }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <IndexedValues nums={nums} />
    <output aria-label="Answer for this example">{`Answer: ${answerOf(nums)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nums = [], d, quad, count } = step.snapshot ?? {};
  // The three earlier summands and the target, shown as one equation when a match is counted.
  const equation = quad ? `${quad.slice(0, 3).map(i => nums[i]).join(' + ')} = ${nums[quad[3]]}` : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>{`target d = ${d >= 0 ? d : '-'} (value ${d >= 0 ? nums[d] : '-'}) · count ${count}`}</small>
    <IndexedValues nums={nums} highlight={quad ?? (d >= 0 ? [d] : [])} />
    {quad && <output aria-label="Quadruplet">{`Index tuple (${quad.join(', ')}): ${equation}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of whole numbers. Output: the count of matching index tuples.</p>
    {run && <IndexedValues nums={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : '-'}</output>
  </>;
  if (id === 'order-rule') return <p>Indices must satisfy {'a < b < c < d'}. Equal values at different indices are different choices.</p>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example for this edge case:</p>
    <ExampleAnswer nums={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (id === 'edge-short-input') return <p role="note">The input check needs at least four values, so no example is run.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (PHASE_SCENES.includes(id)) return <p role="status">No step of this kind runs for the current input.</p>;
  return null;
}
