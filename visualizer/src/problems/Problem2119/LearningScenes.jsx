// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, reversalSummary } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Shows one input through both reversals and the final comparison.
function ReversalRow({ num }) {
  const { once, twice, result } = reversalSummary(num);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row}>
      <span style={chip}>{num}</span><span>→</span><span style={chip}>{once}</span><span>→</span><span style={chip}>{twice}</span>
    </div>
    <output aria-label="Answer for this example">{`${twice} ${result ? 'equals' : 'does not equal'} ${num} → ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const digits = (step.steps ?? []).map(item => item.digit);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>input {step.input} · output {step.output}</small>
    {digits.length > 0 && <div style={row} aria-label="Digits read">
      {digits.map((digit, index) => <span key={index} style={chip}>{digit}</span>)}
    </div>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one whole number that the visualizer accepts from 0 to 1000000. Output: true or false.</p>
    <ReversalRow num={run?.input?.num ?? edgeExamples.trailingZero} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? (run.result ? 'true' : 'false') : ''}</output>
  </>;
  if (id === 'reversal-rule') return <>
    <p>Reversing reads from the last digit to the first, so a trailing zero becomes a leading zero and disappears.</p>
    <ReversalRow num={edgeExamples.trailingZero} />
  </>;
  if (id === 'edge-zero') return <>
    <p>Zero has no digits, so reversing it leaves it at zero both times.</p>
    <output aria-label="Answer for this example">0 → 0 → 0 equals 0 → true</output>
  </>;
  if (id === 'edge-two-digit-zero') return <>
    <p>A two-digit number ending in zero loses that zero on the first reversal.</p>
    <output aria-label="Answer for this example">10 → 1 → 1 does not equal 10 → false</output>
  </>;
  if (id === 'edge-single-digit') return <ReversalRow num={edgeExamples.singleDigit} />;
  if (id === 'edge-no-trailing-zero') return <ReversalRow num={edgeExamples.longRun} />;
  if (id === 'edge-trailing-zero-lost') return <ReversalRow num={edgeExamples.trailingZero} />;
  if (id === 'edge-internal-zeros') return <ReversalRow num={edgeExamples.internalZeros} />;
  if (id === 'edge-trailing-zeros-run') return <ReversalRow num={edgeExamples.trailingRun} />;
  if (id === 'edge-upper-bound') return <ReversalRow num={edgeExamples.upperBound} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
