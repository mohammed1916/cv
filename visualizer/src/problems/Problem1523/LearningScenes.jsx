// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, EDGE_EXAMPLES, EXAMPLE_INPUTS } from './learningSteps.js'

export { getLearningSteps }

const isOdd = x => x % 2 === 1

// Cells for the integers in [low, high], capped at 21 so huge intervals stay readable.
// marks(x) returns a background for each cell; odd cells keep a faint tint by default.
function NumberLine({ run, marks, label }) {
  const { low, high } = run.input
  const values = []
  for (let x = low; x <= high && values.length < 21; x++) values.push(x)
  const truncated = high - low + 1 > 21
  return <div role="img" aria-label={label ?? `Integers from ${low} to ${high}`} style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
    {values.map(x => <div key={x} data-value={x} data-odd={isOdd(x) ? 'yes' : 'no'} style={{
      minWidth: 30, padding: '4px 6px', textAlign: 'center', fontFamily: 'monospace', boxSizing: 'border-box',
      border: '1px solid var(--border)', color: 'var(--text)',
      background: marks?.(x) ?? (isOdd(x) ? 'var(--surface2)' : 'transparent'),
      fontWeight: isOdd(x) ? 700 : 400,
    }}>{x}</div>)}
    {truncated && <small style={{ color: 'var(--text-dim)' }}>… {high - low + 1 - values.length} more values not shown</small>}
  </div>
}

// Phase pictures: the highlighted cells are the odds the current code line has just counted.
function PhasePicture({ id, run, snapshot }) {
  const { low, high } = run.input
  if (id === 'start') return <NumberLine run={run} label={`Interval from ${low} to ${high}`} />
  if (id === 'high') {
    const upto = snapshot?.upto
    return <>
      <NumberLine run={run} label={`Odds up to ${high}`} marks={x => x <= high && isOdd(x) ? 'var(--primary)' : undefined} />
      <p>Odds from 0 through {high}: <output>{upto}</output></p>
    </>
  }
  if (id === 'low') {
    const below = snapshot?.below
    return <>
      <NumberLine run={run} label={`Odds before ${low}`} marks={x => x < low && isOdd(x) ? 'var(--surface2)' : undefined} />
      <p>Odds set aside, below {low}: <output>{below}</output> (the faded part before the interval)</p>
    </>
  }
  if (id === 'difference') {
    return <>
      <NumberLine run={run} label={`Odds in the interval ${low} to ${high}`} marks={x => isOdd(x) ? 'var(--primary)' : undefined} />
      <p>{snapshot?.upto} - {snapshot?.below} = <output>{snapshot?.answer}</output></p>
    </>
  }
  return <p>Answer: <output>{run.result}</output>. Odd cells in the interval are the ones counted.</p>
}

const PHASE_IDS = new Set(['start', 'high', 'low', 'difference', 'done'])

function ExampleList() {
  return <ul>{EXAMPLE_INPUTS.map(example => <li key={example.label}>{example.label}: low {example.input.low}, high {example.input.high}</li>)}</ul>;
}

function EdgeSummary({ id, run }) {
  const input = EDGE_EXAMPLES[id];
  if (!input) return null;
  return <div><p>Example for this case: low {input.low}, high {input.high}.</p>
    {run && <NumberLine run={run} />}</div>;
}

export default function LearningScenes({ scene, run, step }) {
  const id = scene.id;
  if (PHASE_IDS.has(id) && run) return <>
    <p>{step?.message ?? run.frames.find(frame => frame.phase === id)?.message}</p>
    <PhasePicture id={id} run={run} snapshot={step?.snapshot ?? run.frames.find(frame => frame.phase === id)?.snapshot} />
  </>;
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
  return null;
}
