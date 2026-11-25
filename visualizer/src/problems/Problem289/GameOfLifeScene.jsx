// Unique scene for Problem 289: the current generation beside the next generation being written,
// with the cell being decided and its neighbours marked. It reads only the frame it is given.
const cellKey = (r, c) => `${r}:${c}`

function Grid({ label, grid, highlight }) {
  return <figure className="gol-grid-wrap">
    <figcaption>{label}</figcaption>
    <div className="gol-grid" role="img" aria-label={label}>
      {grid.map((row, r) => <div key={r} className="gol-row">
        {row.map((value, c) => {
          const key = cellKey(r, c)
          const className = ['gol-cell', value === 1 ? 'gol-cell--live' : 'gol-cell--dead',
            highlight.current === key ? 'gol-cell--current' : '',
            highlight.neighbours.has(key) ? 'gol-cell--neighbour' : ''].filter(Boolean).join(' ')
          return <span key={c} className={className}>{value}</span>
        })}
      </div>)}
    </div>
  </figure>
}

export default function GameOfLifeScene({ step }) {
  const highlight = {
    current: step.current ? cellKey(...step.current) : null,
    neighbours: new Set(step.neighbours.map(([r, c]) => cellKey(r, c))),
  }
  return <div className="gol-scene">
    <p className="gol-status" role="status">{step.message}</p>
    <div className="gol-pair">
      <Grid label="Current generation (read-only during counting)" grid={step.board} highlight={highlight} />
      <Grid label="Next generation (being written)" grid={step.next} highlight={{ current: highlight.current, neighbours: new Set() }} />
    </div>
    <p className="gol-legend">
      <span className="gol-chip gol-chip--current">outlined: cell being decided</span>
      <span className="gol-chip gol-chip--neighbour">dashed: neighbours counted</span>
      {step.live !== null && <strong>live neighbours: {step.live}</strong>}
    </p>
    <style>{`
      .gol-scene{display:flex;flex-direction:column;gap:10px}
      .gol-status{margin:0;font-size:13px}
      .gol-pair{display:flex;gap:16px;flex-wrap:wrap;justify-content:center}
      .gol-grid-wrap{margin:0;display:flex;flex-direction:column;gap:4px;align-items:center}
      .gol-grid-wrap figcaption{font-size:11px;color:var(--text-muted);text-align:center;max-width:220px}
      .gol-grid{display:flex;flex-direction:column;gap:3px}
      .gol-row{display:flex;gap:3px}
      .gol-cell{width:26px;height:26px;display:flex;align-items:center;justify-content:center;border-radius:4px;border:1px solid var(--border);font-size:11px;font-weight:700}
      .gol-cell--live{background:#1e293b;color:#f8fafc}
      .gol-cell--dead{background:var(--surface);color:var(--text-muted)}
      .gol-cell--neighbour{outline:2px dashed #f59e0b;outline-offset:0}
      .gol-cell--current{outline:3px solid #2563eb;outline-offset:0}
      .gol-legend{margin:0;display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:12px}
      .gol-chip{padding:2px 8px;border-radius:999px;border:1px solid var(--border)}
      .gol-chip--current{outline:2px solid #2563eb}
      .gol-chip--neighbour{border:2px dashed #f59e0b}
    `}</style>
  </div>
}
