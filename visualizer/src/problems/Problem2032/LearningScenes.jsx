// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw from the trace beat.
import { edgeExamples, exampleKeyFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const NAMES = ['nums1', 'nums2', 'nums3'];

function ArrayRow({ input }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {NAMES.map(name => <div key={name} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
      <small>{name}</small>
      {input[name].map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { arrays = [], value, counts } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {value !== undefined && value !== null && <small>value {value}</small>}
    {counts && <div aria-label="Arrays containing the value" style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
      {NAMES.map((name, i) => <span key={name} style={chip}>{name}: {counts[i] ? 'yes' : 'no'}</span>)}
    </div>}
    {arrays.length === 3 && <small>{arrays.map((arr, i) => `${NAMES[i]} has ${new Set(arr).size} distinct value(s)`).join(' · ')}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: three arrays of whole numbers from 1 to 100. Output: the values present in at least two arrays.</p>
    {run && <ArrayRow input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? JSON.stringify(run.result) : ''}</output>
  </>;
  if (exampleKeyFor[id]) {
    const example = edgeExamples[exampleKeyFor[id]];
    return <>
      <ArrayRow input={example.input} />
      <output aria-label="Answer for this example">{`Answer: ${JSON.stringify(example.expected)}`}</output>
    </>;
  }
  if (id === 'edge-empty-rejected') return <p role="note">An array with no values is rejected by the input check, before any step runs.</p>;
  if (id === 'edge-max-length') return <p role="note">Each array may hold up to 20 values, so the longest input still fits one trace.</p>;
  return null;
}
