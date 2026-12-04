// Scenes for the guided story. Edge-case and text scenes show authored grids; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', textAlign: 'center', color: 'var(--text)' };

// The two-row grid. `column` shades the cells left for the second robot after a switch at that column.
function GridView({ grid, column = null }) {
  return <table aria-label="Two-row grid" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>{grid.map((row, r) => <tr key={r}>
      <th style={{ padding: '4px 8px', color: 'var(--text-muted)' }}>{r === 0 ? 'top' : 'bottom'}</th>
      {row.map((value, c) => <td key={c} style={{
        ...cell,
        background: column !== null && ((r === 0 && c > column) || (r === 1 && c < column)) ? 'var(--surface2)' : (c === column ? 'var(--primary-glow)' : 'transparent'),
      }}>{value}</td>)}
    </tr>)}</tbody>
  </table>;
}

function Answer({ grid }) {
  const { result } = buildTrace(grid);
  return <output aria-label="Answer for this grid">{`Smallest second-robot total: ${result}`}</output>;
}

// Running remainders for the current grid: the top suffix after each column and the bottom prefix before it.
function Remainders({ grid }) {
  const n = grid[0].length;
  const top = grid[0].reduce((sum, v) => sum + v, 0);
  const rows = [];
  let topRest = top;
  let bottomTaken = 0;
  for (let i = 0; i < n; i++) {
    topRest -= grid[0][i];
    rows.push({ i, topRest, bottomTaken });
    bottomTaken += grid[1][i];
  }
  return <table aria-label="Remainders per switch column" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th style={cell}>column</th><th style={cell}>top after</th><th style={cell}>bottom before</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.i}>
      <td style={cell}>{row.i}</td><td style={cell}>{row.topRest}</td><td style={cell}>{row.bottomTaken}</td>
    </tr>)}</tbody>
  </table>;
}

function StepState({ step }) {
  const { grid, column, topRest, bottomTaken, best, bestColumn } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {grid && <GridView grid={grid} column={column >= 0 ? column : null} />}
    <small>top remainder {topRest} · bottom skipped {bottomTaken} · best {best === Infinity ? '-' : best}{bestColumn >= 0 ? ` at column ${bestColumn}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The grid has two rows of equal length. Each cell is a number of points.</p>
    <GridView grid={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current grid, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'grid-rule') return <>
    <p>Robot one drops to the bottom row at one column. The example below shades the cells left for robot two when the switch is at column 1.</p>
    <GridView grid={edgeExamples.minWidth} column={1} />
  </>;
  if (id === 'prefix-remainder' || id === 'bottom-prefix') return <>
    <p>These are the two running totals the trace keeps for the current grid.</p>
    <Remainders grid={run.input} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <GridView grid={edgeExamples[EDGE_EXAMPLE[id]]} />
    <Answer grid={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (IMPLEMENTATION_SCENE_IDS.includes(id)) return <p role="status">This step has no trace frames for the current grid.</p>;
  return null;
}

const IMPLEMENTATION_SCENE_IDS = ['build-totals', 'check-switch', 'keep-best', 'return-best'];
