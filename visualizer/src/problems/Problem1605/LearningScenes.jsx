// Scene visuals for the guided story. Every picture comes from the same run or example the narration uses.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'
import { parseInput, buildTrace } from './algorithm.js'

export { getLearningSteps }

const cellStyle = { width: 44, height: 36, textAlign: 'center', border: '1px solid var(--border)', fontFamily: 'monospace' }

// Each row or column demand drawn as a bar, so the size of the open demand is visible at a glance.
function DemandBar({ value, max, label }) {
  const width = max > 0 ? Math.round((value / max) * 100) : 0
  return <div aria-label={`${label} demand ${value}`} style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: 'monospace' }}>
    <span style={{ minWidth: 56 }}>{label}</span>
    <span style={{ flex: 1, minWidth: 80, height: 12, background: 'var(--surface2)', borderRadius: 4, overflow: 'hidden' }}>
      <span style={{ display: 'block', height: '100%', width: `${width}%`, background: 'var(--primary)' }} />
    </span>
    <span>{value}</span>
  </div>
}

function DemandTable({ rows, cols }) {
  const max = Math.max(1, ...rows, ...cols)
  return <section aria-label="Row and column demands" style={{ display: 'grid', gap: 4 }}>
    {rows.map((value, r) => <DemandBar key={`r${r}`} value={value} max={max} label={`row ${r + 1}`} />)}
    <div style={{ height: 6 }} />
    {cols.map((value, c) => <DemandBar key={`c${c}`} value={value} max={max} label={`col ${c + 1}`} />)}
  </section>
}

function GridView({ grid, rows, cols }) {
  return <table className="guided-table" aria-label="Grid">
    <thead><tr><th />{cols.map((c, k) => <th key={k}>col {k + 1} ({c})</th>)}</tr></thead>
    <tbody>{grid.map((row, r) => <tr key={r}><th>row {r + 1} ({rows[r]})</th>
      {row.map((value, c) => <td key={c} style={cellStyle}>{value}</td>)}</tr>)}</tbody>
  </table>
}

// Shows the walk on the grid: the current cell is outlined, and the value just written is green.
function TraceView({ step }) {
  const { grid, rowLeft, colLeft, i, j, placed } = step.snapshot
  return <div style={{ display: 'grid', gap: 8 }}>
    <table className="guided-table" aria-label="Trace grid" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th />{colLeft.map((_, c) => <th key={c} style={{ color: c === j ? 'var(--primary)' : 'var(--text)' }}>col {c + 1}{c === j ? ' (j)' : ''}</th>)}<th>row left</th></tr></thead>
      <tbody>{grid.map((row, r) => <tr key={r}>
        <th style={{ color: r === i ? 'var(--primary)' : 'var(--text)' }}>row {r + 1}{r === i ? ' (i)' : ''}</th>
        {row.map((value, c) => <td key={c} data-current={r === i && c === j ? 'true' : undefined}
          data-placed={placed && placed.i === r && placed.j === c ? 'true' : undefined}
          style={{ ...cellStyle,
            outline: r === i && c === j ? '2px solid var(--primary)' : 'none',
            background: placed && placed.i === r && placed.j === c ? 'color-mix(in srgb, var(--success) 30%, transparent)' : 'transparent' }}>{value}</td>)}
        <td style={{ fontFamily: 'monospace' }}>{rowLeft[r]}</td>
      </tr>)}</tbody>
      <tfoot><tr><th>col left</th>{colLeft.map((v, c) => <td key={c} style={{ textAlign: 'center', fontFamily: 'monospace' }}>{v}</td>)}</tr></tfoot>
    </table>
    <small>Current cell: row {i + 1}, column {j + 1}.</small>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id;
  if (beat?.step) return <><p role="status">{beat.step.message}</p><TraceView step={beat.step} /></>;
  if (!run) return null;
  if (id === 'expected-grid') return <GridView grid={run.result} rows={run.input.rows} cols={run.input.cols} />;
  // Edge scenes show their own example, the same input their narration describes.
  const input = EDGE_EXAMPLES[id] ? parseInput(EDGE_EXAMPLES[id]) : run.input;
  if (id === 'input-output' || id.startsWith('edge-') || id.startsWith('intuition-')) {
    const example = EDGE_EXAMPLES[id] ? buildTrace(input) : null;
    return <>
      <DemandTable rows={input.rows} cols={input.cols} />
      {example && <GridView grid={example.result} rows={input.rows} cols={input.cols} />}
    </>;
  }
  return null;
}
