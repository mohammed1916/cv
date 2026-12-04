// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw from the trace beat.
import { edgeExamples, edgeAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_KEY = {
  'edge-nested': 'nested', 'edge-even': 'even', 'edge-pair': 'pair', 'edge-overlap': 'repeated',
  'edge-endpoint': 'endpoint', 'edge-touching': 'touching', 'edge-mismatch': 'even', 'edge-minimum': 'pair',
};

function Letters({ text }) {
  return <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
    {[...text].map((ch, i) => <span key={i} style={chip}>{ch}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the pointers and the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'expand' && <small>centre {step.centre} · l={step.l} · r={step.r}</small>}
    {step.phase === 'combine' && <small>split {step.split} · product {step.product}</small>}
    {step.ans !== undefined && <output aria-label="Best so far">Best so far: {step.ans}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const key = EDGE_KEY[id];
  if (id === 'input-output') return <>
    <p>Input: a string of 2 to 14 lowercase letters. Output: one number, the best product.</p>
    <Letters text={run.input.s} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (key) return <>
    <Letters text={edgeExamples[key]} />
    <output aria-label="Answer for this example">{`Answer: ${edgeAnswers[key]}`}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
