// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, EDGE_SCENE_EXAMPLES, solveExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A short authored string shown letter by letter, with its answer.
function Example({ text }) {
  const { result } = solveExample(text);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }} aria-label="Example string">
      {[...text].map((ch, i) => <span key={i} style={chip}>{ch}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Distinct palindromes: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const { letter, first, last, inside = [], total } = step;
  const hasPair = letter && first !== -1 && last - first >= 2;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{letter ? `Letter ${letter}` : 'Final total'}</strong></p>
    {hasPair && <small>outer pair at {first} and {last} · middle letters {inside.join(', ') || 'none'}</small>}
    <output aria-label="Running total">{`Total so far: ${total}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const step = beat?.step;
  if (step) return <StepState step={step} />;
  if (id === 'input-output') return <>
    <p>Input: a string of one to thirty lowercase letters. Output: a count of distinct palindromes of length three.</p>
    {run && <small>Current string: <code>{run.input.s}</code></small>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current string, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (EDGE_SCENE_EXAMPLES[id]) return <Example text={edgeExamples[EDGE_SCENE_EXAMPLES[id]]} />;
  if (id === 'edge-invalid-input') return <p role="note">Only one to thirty lowercase letters are accepted. Anything else is rejected before the trace starts.</p>;
  return <p>{beat?.narration}</p>;
}
