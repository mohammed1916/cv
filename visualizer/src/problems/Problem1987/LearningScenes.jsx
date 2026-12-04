// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The trace state after one operation: the bit read, the two running counts and the running total.
function StepState({ step }) {
  const { binary, index, endsOne, endsZero, hasZero, total } = step.snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Binary string" style={{ display: 'flex', gap: 4, fontFamily: 'monospace' }}>
      {[...binary].map((ch, i) => <span key={i} style={{ ...chip, borderWidth: i === index ? 2 : 1 }}>{ch}</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running counts">
      <span style={chip}>ends in 1 → {endsOne}</span>
      <span style={chip}>ends in 0 → {endsZero}</span>
      <span style={chip}>lone 0 → {hasZero ? 'yes' : 'no'}</span>
      <span style={chip}>total → {total}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Input example">{`binary = "${run?.input ?? edgeExamples.oneThenZero}"`}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{`Answer: ${run?.result ?? 0}`}</output>
  </>;
  if (id.startsWith('edge-')) return <>
    <p>{beat?.narration}</p>
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
