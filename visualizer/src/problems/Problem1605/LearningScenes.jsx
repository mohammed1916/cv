// Scene visuals for the guided story. Every picture comes from the same run or example the narration uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { parseInput } from './algorithm.js'

export { getLearningSteps }

function DemandTable({ rows, cols }) {
  return <table className="guided-table" aria-label="Row and column demands">
    <thead><tr><th>Row</th><th>Demand</th></tr></thead>
    <tbody>{rows.map((value, r) => <tr key={r}><td>row {r + 1}</td><td>{value}</td></tr>)}</tbody>
    <tfoot><tr><th>Columns</th><th>{cols.join(', ')}</th></tr></tfoot>
  </table>
}

function GridView({ grid }) {
  return <table className="guided-table" aria-label="Grid">
    <tbody>{grid.map((row, r) => <tr key={r}>{row.map((value, c) => <td key={c}>{value}</td>)}</tr>)}</tbody>
  </table>
}

function TraceView({ step }) {
  const { grid, rowLeft, colLeft, i, j, placed } = step.snapshot
  return <div style={{ display: 'grid', gap: 8 }}>
    <table className="guided-table" aria-label="Trace grid">
      <tbody>{grid.map((row, r) => <tr key={r}>
        {row.map((value, c) => <td key={c} data-current={r === i && c === j ? 'true' : undefined}
          data-placed={placed && placed.i === r && placed.j === c ? 'true' : undefined}>{value}</td>)}
        <td>left {rowLeft[r]}</td>
      </tr>)}</tbody>
      <tfoot><tr>{colLeft.map((v, c) => <td key={c}>left {v}</td>)}</tr></tfoot>
    </table>
    <small>Current cell: row {i + 1}, column {j + 1}.</small>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  if (beat?.step) return <><p role="status">{beat.step.message}</p><TraceView step={beat.step} /></>;
  if (!run) return null;
  if (id === 'expected-grid') return <GridView grid={run.result} />;
  // Edge scenes show their own example, the same input their narration describes.
  const input = EDGE_EXAMPLES[id] ? parseInput(EDGE_EXAMPLES[id]) : run.input;
  if (id === 'input-output' || id.startsWith('edge-') || id.startsWith('intuition-')) return <DemandTable rows={input.rows} cols={input.cols} />;
  return null;
}
