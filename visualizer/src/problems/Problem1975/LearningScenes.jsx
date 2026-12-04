// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace, parseInput } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { height: 40, minWidth: 48, display: 'grid', placeItems: 'center', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface2)', color: 'var(--text)', fontFamily: 'monospace' };

function MatrixView({ matrix, label }) {
  return <div aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${matrix.length}, 48px)`, gap: 4, justifyContent: 'center' }}>
    {matrix.flatMap((row, r) => row.map((v, c) => <div key={`${r}-${c}`} style={{ ...cell, color: v < 0 ? 'var(--error)' : 'var(--text)' }}>{v}</div>))}
  </div>;
}

function answerFor(matrix) {
  return buildTrace(parseInput(JSON.stringify(matrix))).result;
}

// Trace beat for the implementation scenes: the state after this cell or decision.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>total {step.total} · negatives {step.negatives} · smallest magnitude {step.smallest === Infinity ? '-' : step.smallest}</small>
    {step.result !== undefined && <output aria-label="Result">{`Maximum sum: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <MatrixView matrix={run?.input.matrix ?? edgeExamples.evenParity} label="Example matrix" />;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : '-'}</output>
  </>;
  if (id === 'req-one-negative-left') return <>
    <MatrixView matrix={edgeExamples.oddNoZero} label="Odd parity example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.oddNoZero)}`}</output>
  </>;
  if (id === 'edge-zero-absorbs') return <>
    <MatrixView matrix={edgeExamples.zeroAbsorbs} label="Zero example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.zeroAbsorbs)}`}</output>
  </>;
  if (id === 'edge-even-parity') return <>
    <MatrixView matrix={edgeExamples.evenParity} label="Even parity example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.evenParity)}`}</output>
  </>;
  if (id === 'edge-all-nonnegative') return <>
    <MatrixView matrix={edgeExamples.allNonnegative} label="Nonnegative example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.allNonnegative)}`}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
