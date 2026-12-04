// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps.js';
import { buildTrace } from './algorithm.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an input's values and the lonely values it produces.
function ExampleRow({ values }) {
  const { result } = buildTrace({ nums: values });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example input">
      {values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Lonely values: [${result.join(', ')}]`}</output>
  </div>;
}

// Implementation beat: the rows and lonely list after this trace frame.
function StepState({ step }) {
  const { rows = [], lonely = [] } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Distinct values">
      {rows.length ? rows.map(row => <span key={row.value} style={chip}>{row.value} × {row.occurs}{row.lonely === 'yes' ? ' · lonely' : ''}</span>) : <em>no values checked yet</em>}
    </div>
    <small>{`Lonely so far: ${lonely.length ? lonely.join(', ') : 'none'}`}</small>
  </div>;
}

const EDGE_VALUES = {
  'edge-single-value': edgeExamples.single,
  'edge-repeats': edgeExamples.repeats,
  'edge-adjacent-pair': edgeExamples.pair,
  'edge-gap-of-two': edgeExamples.gap,
  'edge-zero-and-max': edgeExamples.boundary,
  'edge-triple-occurrence': edgeExamples.mixed,
  'edge-top-of-range': edgeExamples.boundary,
  'edge-mixed-run': edgeExamples.mixed,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 40 integers, each from 0 to 40. Output: every lonely value, in ascending order.</p>
    {run && <ExampleRow values={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{`[${run.result.join(', ')}]`}</output>
  </>;
  if (id === 'lonely-rule') return <>
    <p>A value is lonely only when it occurs exactly once, and both value minus one and value plus one are absent.</p>
    <ExampleRow values={edgeExamples.boundary} />
  </>;
  if (EDGE_VALUES[id]) return <>
    <p>Authored example for this edge case:</p>
    <ExampleRow values={EDGE_VALUES[id]} />
  </>;
  if (id === 'occurrence-means-one' || id === 'neighbours-are-values' || id === 'count-then-check') return <>
    <p>{beat?.narration}</p>
  </>;
  if (['pairwise-scan', 'sorted-scan', 'count-map', 'chosen-strategy'].includes(id)) return <p>{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
