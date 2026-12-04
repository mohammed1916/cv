// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows one authored input with its three-integer answer.
function Example({ num, label }) {
  const { result } = buildTrace({ num });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{label ?? 'num'} = {num}</span>
    <output aria-label="Answer for this example">{result.length ? `Triple: ${result.join(', ')}` : 'Empty list: no triple'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.x !== undefined && <small>middle value x = {step.x}</small>}
    {step.result && step.result.length > 0 && <output aria-label="Triple">{step.result.join(', ')}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one non-negative integer num. Output: three consecutive integers that sum to num, or an empty list.</p>
    {run && <Example num={run.input.num} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    {run && <output aria-label="Expected answer">{run.result.length ? run.result.join(', ') : 'empty list'}</output>}
  </>;
  if (id === 'divisibility-rule') return <>
    <p>The three integers are x - 1, x and x + 1. Their sum is 3x, so only multiples of three can be reached.</p>
    <Example num={edgeExamples.three} label="example" />
  </>;
  if (id === 'edge-non-multiple') return <Example num={edgeExamples.eight} label="example" />;
  if (id === 'edge-zero') return <Example num={edgeExamples.zero} label="example" />;
  if (id === 'edge-one') return <Example num={edgeExamples.one} label="example" />;
  if (id === 'edge-three') return <Example num={edgeExamples.three} label="example" />;
  if (id === 'edge-large-multiple') return <Example num={edgeExamples.largeMultiple} label="example" />;
  if (id === 'edge-max-domain') return <Example num={edgeExamples.maxDomain} label="example" />;
  if (id === 'edge-negative-input') return <p role="note">A negative input is rejected by the input check, so no trace is built.</p>;
  if (id === 'edge-non-integer-input') return <p role="note">A non-integer such as 1.5 is rejected by the input check.</p>;
  if (id.startsWith('check-') || id.startsWith('build-') || id.startsWith('return-')) {
    if (beat?.step) return <StepState step={beat.step} />;
    return <p role="status">{beat?.narration}</p>;
  }
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
