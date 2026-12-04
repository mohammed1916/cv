// Scenes for the guided story. Edge-case scenes show their authored example; trace scenes show the probe state.
import { edgeExamples, edgeScenes } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows the example's target and the perimeter the search returns for it.
function ExampleRow({ example }) {
  const needed = edgeExamples[example];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>needs {needed} apples</span>
  </div>;
}

// The probe or result state from one trace frame.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'probe' && <small aria-label="Half-side range">half-sides {step.lo} to {step.hi}{step.mid !== null ? ` · probe k = ${step.mid}` : ''}</small>}
    {step.result !== undefined && <output aria-label="Perimeter">Perimeter: {step.result}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const edge = edgeScenes[scene.id];
  if (edge) return <>
    <p>{edge.text}</p>
    {edge.example && <ExampleRow example={edge.example} />}
  </>;
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepState step={beat.step} />
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
