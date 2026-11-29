// Unique scene for Problem 59: the n by n grid with rings coloured by depth, the unfilled rectangle
// outlined, and the cell being written highlighted. Boundary values are also listed in text.
export default function SpiralMatrixIIScene({ run, step }) {
  const n = run.input
  const { matrix, top, bottom, left, right } = step
  const finished = step.phase === 'done'
  const cellSize = n > 12 ? 30 : 38
  return <div className="sm-scene">
    <p className="sm-bounds" aria-live="polite">
      {finished ? 'Spiral complete.' : <>Unfilled rectangle: rows {top}–{bottom}, columns {left}–{right} · next value <strong>{step.num}</strong></>}
    </p>
    <div className="sm-scroll">
      <div className="sm-grid" style={{ gridTemplateColumns: `repeat(${n}, ${cellSize}px)` }} role="table" aria-label={`${n} by ${n} spiral matrix`}>
        {matrix.map((row, r) => row.map((value, c) => {
          const ring = Math.min(r, c, n - 1 - r, n - 1 - c)
          const inside = r >= top && r <= bottom && c >= left && c <= right
          const current = step.cell && step.cell[0] === r && step.cell[1] === c
          const classes = ['sm-cell', `sm-ring-${ring % 4}`, value === 0 && inside && 'sm-cell--open', current && 'sm-cell--current'].filter(Boolean).join(' ')
          return <div key={`${r}-${c}`} className={classes} style={{ width: cellSize, height: cellSize }} role="cell">
            {value === 0 ? '' : value}
          </div>
        }))}
      </div>
    </div>
    <p className="sm-legend">
      <span className="sm-key sm-key--open" /> unfilled, inside the rectangle <span className="sm-key sm-key--current" /> cell written this step
    </p>
    <style>{`
      .sm-scene{display:flex;flex-direction:column;gap:10px}
      .sm-bounds{margin:0;font-size:13px}
      .sm-scroll{overflow:auto;max-width:100%;padding:2px}
      .sm-grid{display:grid;gap:2px;width:max-content}
      .sm-cell{display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:12px;border-radius:3px;background:var(--surface);border:1px solid var(--border)}
      .sm-ring-0{background:#e0f2fe;color:#0f172a;}
      .sm-ring-1{background:#dcfce7;color:#0f172a;}
      .sm-ring-2{background:#fef3c7;color:#0f172a;}
      .sm-ring-3{background:#fce7f3;color:#0f172a;}
      .sm-cell--open{background:#f8fafc;border:1px dashed #64748b;color:transparent}
      .sm-cell--current{background:#f59e0b!important;color:#111827;font-weight:700;box-shadow:0 0 0 2px #b45309}
      .sm-legend{margin:0;font-size:12px;color:var(--text-muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
      .sm-key{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border)}
      .sm-key--open{background:#f8fafc;border:1px dashed #64748b;color:#0f172a;}
      .sm-key--current{background:#f59e0b}
    `}</style>
  </div>
}
