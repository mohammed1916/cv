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

// Two bars whose lengths follow the Euclid pair, so each remainder step shrinks the picture.
function PairBars({ a, b }) {
  const top = Math.max(a, b, 1);
  const bar = (label, value) => <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ ...chip, minWidth: 28, textAlign: 'center' }}>{label}</span>
    <span aria-label={`${label} = ${value}`} style={{ display: 'inline-block', height: 14, width: Math.max(2, Math.round((value / top) * 220)), background: 'var(--primary)', borderRadius: 4 }} />
    <span style={chip}>{value}</span>
  </div>;
  return <div aria-label="Euclid pair bars" style={{ display: 'grid', gap: 6 }}>{bar('a', a)}{bar('b', b)}</div>;
}

// Trace beat for the implementation scenes: the array with its running extremes and index, plus the Euclid pair when present.
function StepState({ step }) {
  const { nums = [], smallest, largest, index, minIndex, maxIndex, a, b } = step.snapshot ?? {};
  const marks = {};
  nums.forEach((_, i) => {
    const tags = [];
    if (i === minIndex) tags.push('min');
    if (i === maxIndex) tags.push('max');
    if (i === index) tags.push('now');
    if (tags.length) marks[i] = tags.join(' ');
  });
  const hasPair = a !== null && a !== undefined;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {nums.length > 0 && <ValueRow nums={nums} marks={marks} />}
    <div style={row}>
      <span style={chip}>smallest {smallest ?? '-'}</span>
      <span style={chip}>largest {largest ?? '-'}</span>
      {index >= 0 && <span style={chip}>index {index}</span>}
    </div>
    {hasPair && <>
      <span style={chip} aria-label="Euclid pair">({a}, {b})</span>
      <PairBars a={a} b={b} />
    </>}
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
