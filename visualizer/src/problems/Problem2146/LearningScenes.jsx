// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const cell = (active, extra = {}) => ({ width: 36, height: 36, textAlign: 'center', border: '1px solid var(--border)', fontFamily: 'monospace', background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)', ...extra });

// Small grid: 0 is a wall, a priced cell shows its price and is outlined when it is inside the range.
function GridExample({ example }) {
  const { grid, pricing, start } = example;
  return <table aria-label="Example grid" style={{ margin: '0 auto', borderCollapse: 'collapse' }}>
    <tbody>
      {grid.map((row, r) => <tr key={r}>
        {row.map((value, c) => {
          const wall = value === 0;
          const item = value >= pricing[0] && value <= pricing[1];
          const isStart = start[0] === r && start[1] === c;
          return <td key={c} style={cell(item, { color: wall ? 'var(--text-dim)' : 'var(--text)', fontWeight: isStart ? 700 : 400 })}>
            {wall ? '#' : value}{isStart ? ' S' : ''}
          </td>;
        })}
      </tr>)}
    </tbody>
  </table>;
}

// Answer for a fixed example, taken from the same trace the visualizer runs.
function ExampleAnswer({ example }) {
  const { result } = buildTrace(example);
  const text = result.length ? result.map(([r, c]) => `[${r}, ${c}]`).join(', ') : 'empty list';
  return <output aria-label="Answer for this example">{`Answer: ${text}`}</output>;
}

function ExampleScene({ example, lead }) {
  return <>
    <p>{lead}</p>
    <GridExample example={example} />
    <ExampleAnswer example={example} />
  </>;
}

// Implementation beat: the state after this operation.
function StepState({ step }) {
  const { current, frontier = [], found = [], result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {current && <small>current cell [{current[0]}, {current[1]}]</small>}
    <small>queue ahead: {frontier.length}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Candidates found">
      {found.length ? found.map(([d, p, r, c]) => <span key={`${r}-${c}`} style={chip}>[{r}, {c}] d{d} p{p}</span>) : <em>no candidates yet</em>}
    </div>
    {result && <output aria-label="Result">{`Answer: ${result.length ? result.map(([r, c]) => `[${r}, ${c}]`).join(', ') : 'empty list'}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    {run && <GridExample example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    {run && <output aria-label="Expected answer">{run.result.length ? run.result.map(([r, c]) => `[${r}, ${c}]`).join(', ') : 'empty list'}</output>}
  </>;
  if (id === 'edge-start-item') return <ExampleScene example={edgeExamples.startItem} lead="Start cell S is priced 3, inside the range [2, 4]." />;
  if (id === 'edge-walls-block') return <ExampleScene example={edgeExamples.walls} lead="The wall column # cuts the grid, so the cells on the right are unreachable." />;
  if (id === 'edge-no-items') return <ExampleScene example={edgeExamples.noItems} lead="Every priced cell lies outside the range [2, 5]." />;
  if (id === 'edge-distance-tie') return <ExampleScene example={edgeExamples.distanceTie} lead="Both priced cells are one step from S." />;
  if (id === 'edge-row-col-tie') return <ExampleScene example={edgeExamples.rowColTie} lead="Both items cost 5 and sit one step from S." />;
  if (id === 'edge-k-larger') return <ExampleScene example={edgeExamples.kLarger} lead="Only two cells qualify, and k asks for twenty." />;
  return <p>{beat?.narration}</p>;
}
