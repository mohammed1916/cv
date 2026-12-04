// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A pair of bars scaled to the 60 cap, so the imbalance is visible at a glance.
function PairBars({ num1, num2 }) {
  const bar = (label, value) => <div key={label} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 40px', alignItems: 'center', gap: 8 }}>
    <span style={chip}>{label}</span>
    <div aria-hidden="true" style={{ height: 12, border: '1px solid var(--border)', background: 'var(--surface2)' }}>
      <div style={{ width: `${(value / 60) * 100}%`, height: '100%', background: value === 0 ? 'var(--border)' : 'var(--primary)' }} />
    </div>
    <span style={{ fontFamily: 'monospace', color: 'var(--text)' }}>{value}</span>
  </div>;
  return <div style={{ display: 'grid', gap: 6, width: '100%', maxWidth: 360 }} aria-label={`Pair ${num1} and ${num2}`}>
    {bar('num1', num1)}
    {bar('num2', num2)}
  </div>;
}

function Answer({ result }) {
  return <output aria-label="Answer for this example">{`Operations until one value is 0: ${result}`}</output>;
}

// Trace beat: the pair and operation count after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <PairBars num1={step.a} num2={step.b} />
    <small>operations so far: {step.ans}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two non-negative integers, as JSON. Output: one number, the count of operations.</p>
    {run && <PairBars num1={run.input.num1} num2={run.input.num2} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <Answer result={run.result} />}
  </>;
  if (id === 'operation-rule') return <>
    <p>One operation subtracts the smaller value from the larger one. Example: the pair below before any operation.</p>
    <PairBars num1={edgeExamples.divisorRun.num1} num2={edgeExamples.divisorRun.num2} />
  </>;
  if (id.startsWith('edge-') && id !== 'edge-invalid-input') {
    const example = {
      'edge-zero-first': edgeExamples.zeroFirst,
      'edge-zero-second': { num1: edgeExamples.zeroFirst.num2, num2: edgeExamples.zeroFirst.num1 },
      'edge-both-zero': edgeExamples.bothZero,
      'edge-equal': edgeExamples.equal,
      'edge-divisor-run': edgeExamples.divisorRun,
      'edge-unit-step': edgeExamples.unitStep,
      'edge-largest-value': edgeExamples.largest,
    }[id];
    return <>
      <PairBars num1={example.num1} num2={example.num2} />
      <Answer result={buildTrace(example).result} />
    </>;
  }
  if (id === 'edge-invalid-input') return <p role="note">Values above 60 or non-integers are rejected before any step runs, so there is no trace to draw.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'chosen-strategy') return <p>Simulate each operation, because the visualizer shows every one. The division shortcut is the faster alternative.</p>;
  return null;
}
