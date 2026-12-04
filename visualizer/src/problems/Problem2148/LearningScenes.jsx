// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (highlight = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: highlight ? '2px solid var(--text)' : '1px solid var(--border)',
  background: highlight ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Marks each value as a bound, counted, or not counted, using the same rule as the trace.
function BoundsRow({ nums }) {
  const low = Math.min(...nums);
  const high = Math.max(...nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Values with verdicts">
      {nums.map((value, i) => {
        const counted = value > low && value < high;
        return <span key={i} style={chip(counted)} data-value={value}>
          {value} {counted ? '✓' : value === low || value === high ? '(bound)' : ''}
        </span>;
      })}
    </div>
    <small>smallest {low}, largest {high}</small>
  </div>;
}

function ExampleAnswer({ nums }) {
  const { result } = buildTrace({ nums });
  return <output aria-label="Answer for this example">{`Answer for [${nums.join(', ')}]: ${result}`}</output>;
}

// Implementation beat: the state after this operation, drawn from the trace frame.
function StepState({ step, nums }) {
  const { low, high, count, i } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Values in the array">
      {nums.map((value, k) => <span key={k} style={chip(k === i)}>{value}</span>)}
    </div>
    <small>bounds {low} to {high} · counted {count}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const text = <p>{beat?.narration}</p>;
  if (id === 'input-output') return <>
    {text}
    {run && <div style={row} aria-label="Input values">{run.input.nums.map((v, i) => <span key={i} style={chip()}>{v}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    {text}
    <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  </>;
  if (id === 'strict-rule') return <>
    {text}
    <BoundsRow nums={edgeExamples.negativeMixed} />
  </>;
  if (id === 'edge-empty-rejected') return <p role="note">{beat?.narration}</p>;
  if (EXAMPLE_FOR_EDGE[id]) {
    const nums = EXAMPLE_FOR_EDGE[id];
    return <>
      {text}
      <BoundsRow nums={nums} />
      <ExampleAnswer nums={nums} />
    </>;
  }
  if (beat?.step && run) return <>
    {text}
    <StepState step={beat.step} nums={run.input.nums} />
  </>;
  return text;
}
