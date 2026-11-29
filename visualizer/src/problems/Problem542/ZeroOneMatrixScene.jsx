// Unique scene for Problem 542: the distance grid, with zero sources, queued cells,
// the cell being dequeued and the neighbour that just improved. It reads only the frame it is given.
export default function ZeroOneMatrixScene({ run, step }) {
  const mat = run.input
  const cols = mat[0].length
  const queued = new Set(step.queue.map(([r, c]) => `${r},${c}`))
  const isCurrent = (r, c) => step.currentCell !== null && step.currentCell[0] === r && step.currentCell[1] === c
  const isNeighbour = (r, c) => step.neighbour !== null && step.neighbour[0] === r && step.neighbour[1] === c
  const stateOf = (r, c) => {
    if (isCurrent(r, c)) return 'current'
    if (isNeighbour(r, c)) return 'updated'
    if (queued.has(`${r},${c}`)) return 'queued'
    if (mat[r][c] === 0) return 'source'
    if (step.dist[r][c] === Infinity) return 'unknown'
    return 'known'
  }
  const labels = {
    source: 'Zero source', current: 'Dequeued now', updated: 'Just improved', queued: 'In queue', known: 'Distance set', unknown: 'Still infinity',
  }

  return <div className="zo-scene">
    <section aria-label="Distance grid">
      <h4>Distances to the nearest 0</h4>
      <div className="zo-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {step.dist.map((row, r) => row.map((dist, c) => {
          const state = stateOf(r, c)
          return <div key={`${r}-${c}`} className={`zo-cell zo-cell--${state}`} aria-label={`row ${r} column ${c} ${labels[state]} distance ${dist === Infinity ? 'infinity' : dist}`}>
            <span className="zo-coord">{r},{c}</span>
            <strong>{dist === Infinity ? '∞' : dist}</strong>
          </div>
        }))}
      </div>
    </section>
    <section aria-label="Queue">
      <h4>Queue ({step.queue.length} waiting, {step.processed} processed)</h4>
      <div className="zo-queue">
        {step.queue.length === 0 ? <span className="zo-empty">empty</span>
          : step.queue.map(([r, c], index) => <span key={`${index}-${r}-${c}`} className="zo-chip">({r}, {c})</span>)}
      </div>
    </section>
    <ul className="zo-legend" aria-label="Legend">
      {Object.entries(labels).map(([state, text]) => <li key={state}><span className={`zo-swatch zo-cell--${state}`} aria-hidden="true" />{text}</li>)}
    </ul>
    <style>{`
      .zo-scene{display:flex;flex-direction:column;gap:12px}
      .zo-scene h4{margin:0 0 6px;font-size:12px}
      .zo-grid{display:grid;gap:4px}
      .zo-cell{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:44px;border:2px solid var(--border);border-radius:6px;background:var(--surface);color:var(--text);font-size:12px}
      .zo-cell strong{font-family:monospace;font-size:15px}
      .zo-coord{font-size:9px;color:var(--text-muted)}
      .zo-cell--source{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .zo-cell--current{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .zo-cell--updated{background:#ede9fe;border-color:#8b5cf6;color:#0f172a;}
      .zo-cell--queued{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .zo-cell--known{background:var(--surface);border-color:var(--text-muted)}
      .zo-cell--unknown{opacity:.6}
      .zo-queue{display:flex;flex-wrap:wrap;gap:4px;min-height:28px;padding:6px;border-radius:4px;background:var(--surface)}
      .zo-chip{padding:3px 8px;border:1px solid #0ea5e9;border-radius:4px;font-family:monospace;font-size:11px;color:var(--text)}
      .zo-empty{color:var(--text-muted);font-size:12px}
      .zo-legend{display:flex;flex-wrap:wrap;gap:8px 14px;list-style:none;margin:0;padding:0;font-size:11px}
      .zo-legend li{display:flex;align-items:center;gap:6px}
      .zo-swatch{display:inline-block;width:14px;height:14px;border-radius:3px;border:2px solid var(--border)}
    `}</style>
  </div>
}
