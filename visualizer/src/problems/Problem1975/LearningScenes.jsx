// Scenes for the guided story. Each picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cellStyle = { height: 44, minWidth: 48, display: 'grid', placeItems: 'center', borderRadius: 6, fontFamily: 'monospace' };

// Matrix with scan state: cells before the current one are visited, the current cell has a ring,
// and the smallest magnitude seen so far is highlighted. Negative values are red.
function MatrixState({ matrix, step, label = 'Matrix' }) {
  const cur = step?.cell;
  const small = step?.smallestAt;
  const curIndex = cur ? cur[0] * matrix.length + cur[1] : -1;
  return <div aria-label={label} style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${matrix.length}, 52px)`, gap: 4, justifyContent: 'center' }}>
    {matrix.flatMap((row, r) => row.map((v, c) => {
      const index = r * matrix.length + c;
      const visited = step ? (cur ? index <= curIndex : true) : false;
      const isCur = !!cur && cur[0] === r && cur[1] === c;
      const isSmall = !!small && small[0] === r && small[1] === c;
      return <div key={`${r}-${c}`} data-visited={visited ? 'yes' : 'no'} style={{
        ...cellStyle,
        border: isCur ? '2px solid var(--primary)' : '1px solid var(--border)',
        background: isSmall ? 'color-mix(in srgb, var(--primary) 22%, var(--surface2))' : visited ? 'var(--surface2)' : 'var(--surface)',
        color: v < 0 ? 'var(--error)' : visited ? 'var(--text)' : 'var(--muted, var(--text))',
        opacity: step && !visited ? 0.5 : 1,
      }}>{v}</div>;
    }))}
  </div>;
}

function answerFor(matrix) {
  return buildTrace(parseInput(JSON.stringify(matrix))).result;
}

// Trace beat for the implementation scenes: the running totals after this cell or decision.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>total {step.total} · negatives {step.negatives} · smallest magnitude {step.smallest === Infinity ? '-' : step.smallest}</small>
    {step.result !== undefined && <output aria-label="Result">{`Maximum sum: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const matrix = run?.input.matrix;
  if (id === 'input-output') return <MatrixState matrix={matrix ?? edgeExamples.evenParity} label="Example matrix" />;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : '-'}</output>
  </>;
  if (id === 'req-one-negative-left') return <>
    <MatrixState matrix={edgeExamples.oddNoZero} label="Odd parity example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.oddNoZero)}`}</output>
  </>;
  if (id === 'edge-zero-absorbs') return <>
    <MatrixState matrix={edgeExamples.zeroAbsorbs} label="Zero example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.zeroAbsorbs)}`}</output>
  </>;
  if (id === 'edge-even-parity') return <>
    <MatrixState matrix={edgeExamples.evenParity} label="Even parity example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.evenParity)}`}</output>
  </>;
  if (id === 'edge-all-nonnegative') return <>
    <MatrixState matrix={edgeExamples.allNonnegative} label="Nonnegative example" />
    <output aria-label="Answer for this example">{`Answer: ${answerFor(edgeExamples.allNonnegative)}`}</output>
  </>;
  if (beat?.step) return <>
    <MatrixState matrix={matrix ?? edgeExamples.evenParity} step={beat.step} />
    <StepState step={beat.step} />
  </>;
  return null;
}
