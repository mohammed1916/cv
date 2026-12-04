// Scenes for the guided story. Edge-case scenes show an authored input with its signed terms and the real answer from buildTrace.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeSceneInputs, implementationScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Each value with its sign in the alternating pattern: added first, then subtracted, and so on.
function SignedTerms({ values }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Signed terms">
      {values.map((value, i) => <span key={i} style={chip}>{`${i % 2 === 0 ? '+' : '−'} ${value}`}</span>)}
    </div>
    <small>{`Pattern: ${values.map((_, i) => (i % 2 === 0 ? 'added' : 'subtracted')).join(', ')}`}</small>
  </div>;
}

function ExampleAnswer({ values }) {
  const { result } = buildTrace(values);
  return <>
    <SignedTerms values={values} />
    <output aria-label="Answer for this example">{`Largest alternating sum: ${result}`}</output>
  </>;
}

// Implementation beat: the state after this operation, read from the trace frame.
function StepState({ step }) {
  const { nums = [], index, plusEnd, minusEnd, best } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {index !== undefined && index >= 0 && <small>{`Current value ${nums[index]} at index ${index}`}</small>}
    <div style={row} aria-label="Running states">
      <span style={chip}>plus-ending {String(plusEnd)}</span>
      <span style={chip}>minus-ending {String(minusEnd)}</span>
      <span style={chip}>best {String(best)}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of whole numbers. Output: one number, the largest alternating sum.</p>
    {run && <SignedTerms values={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'alternating-rule') return <>
    <p>Example: the signs inside one subarray alternate, starting with a plus.</p>
    <ExampleAnswer values={edgeExamples.evenWinner} />
  </>;
  if (edgeSceneInputs[id]) return <>
    <p>{beat?.narration ?? ''}</p>
    <ExampleAnswer values={edgeExamples[edgeSceneInputs[id]]} />
  </>;
  if (implementationScenes.includes(id)) {
    if (beat?.step) return <StepState step={beat.step} />;
    return <p role="status">{beat?.narration ?? ''}</p>;
  }
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
