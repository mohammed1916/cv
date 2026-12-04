// Scenes for the guided story. Each requirement edge case has its own scene; implementation scenes draw from trace frames.
import { exampleFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.pieces && <small aria-label="Letter positions">{step.pieces.join(' · ')}</small>}
    <span style={chip} aria-label="Current value">value {step.value}</span>
    <small>{`transform ${step.step} of ${step.k}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const example = exampleFor(scene.id);
  if (example) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>{beat?.narration}</p>
    <div style={{ display: 'flex', gap: 6 }}>
      <span style={chip}>{`s = "${example.s}"`}</span>
      <span style={chip}>{`k = ${example.k}`}</span>
    </div>
    <output aria-label="Answer for this example">{`Answer: ${example.result}`}</output>
  </div>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{beat?.narration}</p>
    {scene.id === 'expected-answer' && run && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
  </div>;
}
