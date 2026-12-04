// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES, EXAMPLE_INPUTS } from './learningSteps.js'

export { getLearningSteps }

function NumberLine({ run, marks }) {
  const { low, high } = run.input
  const values = []
  for (let x = low; x <= high && values.length < 21; x++) values.push(x)
  const truncated = high - low + 1 > 21
  return <div role="img" aria-label={`Integers from ${low} to ${high}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {values.map(x => <div key={x} data-value={x} style={{
      minWidth: 30, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box',
      border: '1px solid var(--border)', background: marks?.(x) ?? (x % 2 === 1 ? 'var(--surface2)' : 'transparent'), color: 'var(--text)',
    }}>{x}</div>)}
    {truncated && <small style={{ color: 'var(--text-dim)' }}>… {high - low + 1 - values.length} more values not shown</small>}
  </div>
}

function ExampleList() {
  return <ul>{EXAMPLE_INPUTS.map(example => <li key={example.label}>{example.label}: low {example.input.low}, high {example.input.high}</li>)}</ul>;
}

function EdgeSummary({ id, run }) {
  const input = EDGE_EXAMPLES[id];
  if (!input) return null;
  return <div><p>Example for this case: low {input.low}, high {input.high}.</p>
    {run && <NumberLine run={run} />}</div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (id === 'input-output') return <><p>Two integers define the interval. The answer is one count.</p><ExampleList /></>;
  if (id === 'expected-count') return <><p>The answer for this input is <strong>{run?.result}</strong>.</p>{run && <NumberLine run={run} />}</>;
  if (id === 'count-not-list') return <><p>Only the count is returned. Odd values are never collected into a list.</p><EdgeSummary id={id} run={run} /></>;
  if (id === 'huge-bounds') return <><p>Large intervals are handled by the formula, not by a scan. Only the two bounds are used.</p><EdgeSummary id={id} run={run} /></>;
  if (id in EDGE_EXAMPLES) return <EdgeSummary id={id} run={run} />;
  if (id === 'prefix-count') return <p>Odd values come in alternating pairs, so counting up to n is a single floor division.</p>;
  if (id === 'subtract-prefix') return <p>The part before low is removed by subtracting its own odd count.</p>;
  if (id === 'parity-pattern') return <p>Parity alternates along the integers, which is why the start of an interval matters.</p>;
  if (id === 'scan-each-integer' || id === 'first-last-odd' || id === 'prefix-difference') return <p>An alternative approach. The trace above uses only the prefix difference.</p>;
  if (id === 'chosen-prefix-difference') return <p>The solver uses the prefix difference: count odds up to high, subtract the count below low.</p>;
  if (run && PHASE_IDS.has(id)) return <><p>{run.frames.find(frame => frame.phase === id)?.message}</p>{run && <NumberLine run={run} />}</>;
  return null;
}

const PHASE_IDS = new Set(['start', 'high', 'low', 'difference', 'done']);
