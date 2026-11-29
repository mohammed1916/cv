// Unique scene for Problem 529: the board grid with the current cell, the BFS queue,
// and the adjacent-mine count of the cell being processed. It reads only the frame it is given.
export default function MinesweeperScene({ step }) {
  const rows = step.board.length
  const cols = step.board[0].length
  const queued = new Set(step.queue.map(([r, c]) => `${r},${c}`))
  const current = step.cell ? `${step.cell[0]},${step.cell[1]}` : null
  const clicked = `${step.click[0]},${step.click[1]}`
  return <div className="ms-scene">
    <section aria-label="Board">
      <h4>Board ({rows} × {cols}); E = unrevealed empty, M = mine, B = revealed blank, digits = adjacent mines, X = hit mine</h4>
      <div className="ms-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 36px))` }}>
        {step.board.flatMap((row, r) => row.map((value, c) => {
          const key = `${r},${c}`
          const cls = ['ms-cell']
          if (key === current) cls.push('ms-cell--current')
          else if (queued.has(key)) cls.push('ms-cell--queued')
          if (key === clicked) cls.push('ms-cell--clicked')
          if (value === 'B') cls.push('ms-cell--blank')
          if (value === 'X') cls.push('ms-cell--hit')
          return <div key={key} className={cls.join(' ')} aria-label={`row ${r} col ${c} ${value}`}>{value}</div>
        }))}
      </div>
    </section>
    <section aria-label="Queue">
      <h4>Queue (front first)</h4>
      <div className="ms-queue">
        {step.queue.length === 0 ? <span className="ms-empty">empty</span>
          : step.queue.map(([r, c]) => <span key={`${r},${c}`} className="ms-chip">({r}, {c})</span>)}
      </div>
    </section>
    <p className="ms-summary" role="status">
      {step.cell ? `Cell (${step.cell[0]}, ${step.cell[1]})` : 'No cell in focus'}
      {step.mines != null ? ` · adjacent mines ${step.mines}` : ''}
    </p>
    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-grid{display:grid;gap:3px}
      .ms-cell{display:flex;align-items:center;justify-content:center;height:36px;border:1px solid var(--border);border-radius:4px;background:var(--surface2);font-family:monospace;font-size:14px;font-weight:700}
      .ms-cell--blank{background:#f3f4f6;color:#6b7280}
      .ms-cell--queued{border:2px solid #0ea5e9}
      .ms-cell--current{background:#fbbf24;border:2px solid #b45309;color:#0f172a;}
      .ms-cell--clicked{outline:2px dashed #8b5cf6;outline-offset:1px}
      .ms-cell--hit{background:#fecaca;color:#991b1b}
      .ms-queue{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .ms-chip{padding:4px 8px;border-radius:4px;background:#e0f2fe;border:1px solid #0ea5e9;font-family:monospace;font-size:12px;color:#0f172a;}
      .ms-empty{color:var(--text-muted);font-size:12px}
      .ms-summary{margin:0;font-size:13px;font-weight:600}
    `}</style>
  </div>
}
