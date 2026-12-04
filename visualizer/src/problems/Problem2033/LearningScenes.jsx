// Scenes for the guided story. Edge cases show their own authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeScenes, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 4, background: 'var(--surface2)', color: 'var(--text)', textAlign: 'center' };

function GridView({ grid, x, label }) {
  return <table aria-label={label} style={{ borderCollapse: 'separate', borderSpacing: 4, margin: '0 auto' }}>
    <tbody>
      {grid.map((row, r) => <tr key={r}>
        {row.map((v, c) => <td key={c} data-value={v} style={cell}>
          {v}<small style={{ display: 'block', color: 'var(--text-dim)' }}>mod {x} = {v % x}</small>
        </td>)}
      </tr>)}
    </tbody>
  </table>;
}

function ExampleAnswer({ example, label }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridView grid={example.grid} x={example.x} label={label} />
    <output aria-label="Answer for this example">{result === -1 ? 'No uniform target exists: answer -1' : `Answer: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function TraceState({ step }) {
  const { values, x, residue, ordered, median, distances } = step.snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>cells {values.join(', ')} · step {x}{residue !== null && residue !== undefined ? ` · shared remainder ${residue}` : ''}</small>
    {ordered && <ul aria-label="Sorted quotients" style={{ listStyle: 'none', padding: 0, display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      {ordered.map((q, i) => <li key={i} style={cell}>{q}{distances ? <small style={{ display: 'block' }}>distance {distances[i]}</small> : null}</li>)}
    </ul>}
    {median !== null && median !== undefined && <output aria-label="Median quotient">Median quotient: {median}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a grid of whole numbers and a step x. Output: the fewest steps of x that make every cell equal, or -1.</p>
    {run && <GridView grid={run.input.grid} x={run.input.x} label="Input grid" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : null}</output>
  </>;
  if (id === 'reach-rule') return <>
    <p>Remainders mod {run ? run.input.x : 'x'} decide reachability: all cells must match.</p>
    {run && <GridView grid={run.input.grid} x={run.input.x} label="Remainders of the current grid" />}
  </>;
  if (edgeScenes[id]) return <ExampleAnswer example={edgeScenes[id]} label={`Example for ${scene.title}`} />;
  if (beat?.step) return <TraceState step={beat.step} />;
  if (run) return <GridView grid={run.input.grid} x={run.input.x} label="Current grid" />;
  return null;
}
