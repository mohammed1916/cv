// Unique scene for Problem 296: the grid with homes and the chosen meeting point, plus the row and
// column projections. The median row and median column are shown as separate axes, which is the key idea.
export default function BestMeetingPointScene({ run, step }) {
  const rowCount = step.grid.length
  const colCount = step.grid[0].length
  const countRows = Array.from({ length: rowCount }, (_, r) => step.rows.filter(value => value === r).length)
  const countCols = Array.from({ length: colCount }, (_, c) => step.cols.filter(value => value === c).length)
  const [meetRow, meetCol] = step.meet ?? []
  const pointer = step.pointer

  return <div className="p296-scene">
    <section aria-label="Grid">
      <h4>Grid (● home, ★ meeting point, outline = scanning)</h4>
      <div className="p296-grid" role="table" aria-label="Homes grid">
        {step.grid.map((line, r) => (
          <div key={r} className="p296-row" role="row">
            {line.map((cell, c) => {
              const isMeet = meetRow === r && meetCol === c
              const isPointer = pointer && pointer[0] === r && pointer[1] === c
              const cls = ['p296-cell', cell === 1 ? 'p296-cell--home' : '', isMeet ? 'p296-cell--meet' : '', isPointer ? 'p296-cell--pointer' : ''].join(' ')
              return <span key={c} role="cell" className={cls}>{isMeet ? '★' : cell === 1 ? '●' : '·'}</span>
            })}
          </div>
        ))}
      </div>
    </section>

    <div className="p296-axes">
      <section aria-label="Homes per row">
        <h4>Rows: homes per row</h4>
        <div className="p296-bars">
          {countRows.map((count, r) => (
            <div key={r} className={`p296-bar-row${r === meetRow ? ' p296-bar-row--median' : ''}`}>
              <span>row {r}</span><i style={{ width: `${count * 22}px` }} /><b>{count}</b>
            </div>
          ))}
        </div>
      </section>
      <section aria-label="Homes per column">
        <h4>Columns: homes per column</h4>
        <div className="p296-bars">
          {countCols.map((count, c) => (
            <div key={c} className={`p296-bar-row${c === meetCol ? ' p296-bar-row--median' : ''}`}>
              <span>col {c}</span><i style={{ width: `${count * 22}px` }} /><b>{count}</b>
            </div>
          ))}
        </div>
      </section>
    </div>

    <p className="p296-status">
      {step.meet ? `Meeting point (${meetRow}, ${meetCol}). ` : ''}
      {step.term ? `${step.term.axis === 'row' ? 'Row' : 'Column'} ${step.term.value} adds ${step.term.distance}. ` : ''}
      Running total: <strong>{step.total}</strong>
      {step.phase === 'done' ? ` · answer ${run.result}` : ''}
    </p>

    <style>{`
      .p296-scene{display:flex;flex-direction:column;gap:12px}
      .p296-scene h4{margin:0 0 6px;font-size:12px}
      .p296-grid{display:inline-flex;flex-direction:column;gap:3px}
      .p296-row{display:flex;gap:3px}
      .p296-cell{width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border,#d1d5db);border-radius:4px;font-size:13px;color:var(--text-muted,#6b7280)}
      .p296-cell--home{color:#0369a1;font-weight:700;background:#e0f2fe}
      .p296-cell--meet{color:#b45309;background:#fef3c7;font-weight:700}
      .p296-cell--pointer{outline:2px solid #7c3aed;outline-offset:1px}
      .p296-axes{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .p296-bars{display:flex;flex-direction:column;gap:3px;font-size:11px}
      .p296-bar-row{display:grid;grid-template-columns:52px 1fr 18px;align-items:center;gap:4px}
      .p296-bar-row i{display:block;height:9px;background:#94a3b8;border-radius:2px;min-width:0}
      .p296-bar-row--median span,.p296-bar-row--median b{color:#b45309;font-weight:700}
      .p296-bar-row--median i{background:#f59e0b}
      .p296-status{margin:0;font-size:12px}
    `}</style>
  </div>
}
