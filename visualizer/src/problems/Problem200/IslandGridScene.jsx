// Unique scene for Problem 200: the grid with each island in its own colour, the scanned cell,
// the BFS cell being expanded, the neighbour under test, and the queue of the current island.
const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e', '#84cc16']

export default function IslandGridScene({ run, step }) {
  const { rows, cols, labels } = step
  const same = (cell, r, c) => cell && cell[0] === r && cell[1] === c
  return <div className="isl-scene">
    <section aria-label="Grid">
      <h4>Grid ({rows} x {cols}) and islands found: {step.count}</h4>
      <div className="isl-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(18px, 28px))` }}>
        {run.input.flatMap((row, r) => [...row].map((ch, c) => {
          const id = labels[r * cols + c]
          const land = ch === '1'
          const isScan = same(step.scan, r, c)
          const isCur = same(step.cur, r, c)
          const isNb = same(step.nb, r, c)
          const style = id >= 0 ? { background: PALETTE[id % PALETTE.length], color: '#fff' } : undefined
          const cls = ['isl-cell', land ? 'isl-cell--land' : 'isl-cell--water', isScan && 'isl-cell--scan', isCur && 'isl-cell--cur', isNb && 'isl-cell--nb'].filter(Boolean).join(' ')
          return <div key={`${r}-${c}`} className={cls} style={style}
            title={`(${r}, ${c}) ${land ? 'land' : 'water'}${id >= 0 ? `, island ${id + 1}` : ''}`}>{ch}</div>
        }))}
      </div>
      <p className="isl-legend">Coloured cells: land already in an island. Outlined: scanned cell (outer ring), dequeued cell (amber), neighbour under test (purple). Text values 0 and 1 are shown on every cell.</p>
    </section>
    <section aria-label="Queue">
      <h4>Queue of the current island</h4>
      <div className="isl-queue">
        {step.queue.length === 0 ? <span className="isl-empty">empty</span>
          : step.queue.map(([r, c], index) => <span key={`${index}-${r}-${c}`} className="isl-chip">({r}, {c})</span>)}
      </div>
    </section>
    <style>{`
      .isl-scene{display:flex;flex-direction:column;gap:12px}
      .isl-scene h4{margin:0 0 6px;font-size:12px}
      .isl-grid{display:grid;gap:3px;width:max-content;max-width:100%}
      .isl-cell{display:flex;align-items:center;justify-content:center;aspect-ratio:1;font-size:11px;font-weight:700;border-radius:3px;border:1px solid var(--border);background:#f3f4f6;color:#6b7280}
      .isl-cell--land{background:#e0f2fe;color:#0c4a6e}
      .isl-cell--scan{outline:2px solid #111827;outline-offset:1px}
      .isl-cell--cur{background:#f59e0b!important;color:#111827!important}
      .isl-cell--nb{background:#a855f7!important;color:#fff!important}
      .isl-queue{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .isl-chip{padding:3px 7px;border:1px solid #60a5fa;border-radius:4px;background:#dbeafe;font-size:12px;color:#0f172a;}
      .isl-empty{color:var(--text-muted);font-size:12px}
      .isl-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
