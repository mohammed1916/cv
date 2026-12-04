// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Example({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Example values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}
      <span style={chip}>k = {example.k}</span>
    </div>
    <output aria-label="Answer for this example">{`Pairs: ${example.answer}`}</output>
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const { counts = [], pairs, gained, value, index } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {value !== undefined && index >= 0 && <small>value {value} at index {index}</small>}
    <div aria-label="Counts so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {counts.length ? counts.map(([v, c]) => <span key={v} style={chip}>{v} × {c}</span>) : <em>no values counted</em>}
    </div>
    <small>new pairs: {gained ?? 0} · total: {pairs ?? 0}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.example) return <Example example={beat.example} />;
  if (id === 'input-output' && run) return <Example example={{ nums: run.input.nums, k: run.input.k, answer: run.result }} />;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : 'Answer: see the input'}</output>;
  if (id === 'edge-empty-input') return <p role="note">The input check needs at least one value, so an empty array never reaches the trace.</p>;
  return null;
}
