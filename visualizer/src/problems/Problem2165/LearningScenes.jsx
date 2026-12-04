// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an input and its rearranged result as chips, for the edge-case and expected-answer scenes.
function Example({ label, input, result }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>{label}: {input}</span>
      <span style={chip}>answer {result}</span>
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the digits after this operation.
function StepState({ step }) {
  const digits = Array.isArray(step.digits) ? step.digits : [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Digits now">
      {digits.length ? digits.map((digit, i) => <span key={i} style={chip}>{digit}</span>) : <em>no digits</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one integer with at most 12 digits, possibly negative. Output: the smallest rearranged value.</p>
    {run && <Example label="input" input={run.input.num} result={run.result} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'rearrange-rule') return <>
    <p>Every digit is used exactly once. The sign is kept, and the result may not start with a zero.</p>
    {run && <Example label="input" input={run.input.num} result={run.result} />}
  </>;
  if (id === 'edge-single-digit') return <Example label="input" input={edgeExamples.single} result={edgeExamples.single} />;
  if (id === 'edge-zero') return <Example label="input" input={edgeExamples.zero} result={edgeExamples.zero} />;
  if (id === 'edge-zero-inside') return <Example label="input" input={edgeExamples.zeroInside} result={2004} />;
  if (id === 'edge-negative') return <Example label="input" input={edgeExamples.negative} result={-5200} />;
  if (id === 'edge-repeated-digits') return <Example label="input" input={edgeExamples.repeated} result={1222} />;
  if (id === 'edge-negative-zeros') return <Example label="input" input={edgeExamples.negativeZeros} result={-110000000000} />;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
