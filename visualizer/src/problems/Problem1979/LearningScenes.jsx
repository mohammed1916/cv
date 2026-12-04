// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeExampleFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function ValueRow({ nums, marks = {} }) {
  return <div style={row} aria-label="Array values">
    {nums.map((value, i) => <span key={i} style={{ ...chip, ...(marks[i] ? { border: '2px solid var(--text)' } : {}) }}>{value}{marks[i] ? ` (${marks[i]})` : ''}</span>)}
  </div>;
}

// Shows one authored example with its extremes and gcd, so the narration can be checked against the picture.
function ExampleScene({ nums }) {
  const min = Math.min(...nums), max = Math.max(...nums);
  const marks = {};
  nums.forEach((value, i) => {
    if (value === min && marks[i] === undefined) marks[i] = 'smallest';
    if (value === max && marks[i] === undefined) marks[i] = 'largest';
  });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ValueRow nums={nums} marks={marks} />
    <output aria-label="Extremes">{`Smallest ${min}, largest ${max}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const { smallest, largest, index, a, b } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row}>
      <span style={chip}>smallest {smallest ?? '-'}</span>
      <span style={chip}>largest {largest ?? '-'}</span>
      {index >= 0 && <span style={chip}>index {index}</span>}
      {a !== null && a !== undefined && <span style={chip} aria-label="Euclid pair">({a}, {b})</span>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output' && run) return <>
    <p>{beat?.narration}</p>
    <ValueRow nums={run.input} />
  </>;
  if (id === 'expected-answer' && run) return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>
  </>;
  if (edgeExampleFor[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleScene nums={edgeExamples[edgeExampleFor[id]]} />
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
