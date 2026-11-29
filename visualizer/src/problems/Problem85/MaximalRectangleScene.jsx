// Unique scene for Problem 85: the binary matrix with the current row marked, the column heights
// built so far, the histogram stack being swept, and the span of the rectangle being measured.
// It reads only the frame it is given, so seeking backward needs no history.
export default function MaximalRectangleScene({ run, step }) {
  const { matrix, heights } = step
  const n = matrix[0]?.length ?? 0
  const cell = Math.max(22, Math.min(44, Math.floor(300 / Math.max(1, n))))
  const inStack = index => step.stack.includes(index)
  const inSpan = index => step.span && index >= step.span.left && index <= step.span.right
  return <div className="mrs-scene">
    <section aria-label="Binary matrix">
      <h4>Matrix (current row {step.phase === 'done' ? 'none' : step.row})</h4>
      <div className="mrs-grid" style={{ gridTemplateColumns: `repeat(${n}, ${cell}px)` }}>
        {matrix.map((rowCells, r) => rowCells.map((value, c) => {
          const classes = ['mrs-cell',
            value === '1' ? 'mrs-cell--one' : 'mrs-cell--zero',
            r === step.row ? 'mrs-cell--row' : '',
            r === step.row && step.phase === 'height_update' && c === step.col ? 'mrs-cell--now' : ''].filter(Boolean).join(' ')
          return <div key={`${r}-${c}`} className={classes} style={{ width: cell, height: cell }}>{value}</div>
        }))}
      </div>
    </section>
    <section aria-label="Column heights">
      <h4>heights (consecutive 1s up to the current row)</h4>
      <div className="mrs-heights">
        {heights.map((height, c) => <div key={c} className={[
          'mrs-height',
          inStack(c) ? 'mrs-height--stack' : '',
          inSpan(c) ? 'mrs-height--span' : '',
          step.phase === 'area_calc' && c === step.idx ? 'mrs-height--popped' : '',
          step.phase === 'stack_sweep' && c === step.i ? 'mrs-height--reading' : '',
        ].filter(Boolean).join(' ')}>
          <strong>{height}</strong><span>{c}</span>
        </div>)}
      </div>
      <p className="mrs-legend">Purple: columns on the stack. Blue: columns spanned by the popped rectangle.</p>
    </section>
    <p className="mrs-summary">best in this row: <strong>{step.rowBest ?? 0}</strong> · best overall: <strong>{step.best}</strong></p>
    <p className="mrs-message" role="status">{step.message}</p>
    <style>{`
      .mrs-scene{display:flex;flex-direction:column;gap:12px}
      .mrs-scene h4{margin:0 0 6px;font-size:12px}
      .mrs-grid{display:grid;gap:4px;justify-content:center}
      .mrs-cell{display:flex;align-items:center;justify-content:center;border-radius:6px;font-weight:700;font-size:13px;border:1px solid var(--border)}
      .mrs-cell--one{background:#bbf7d0;color:#14532d}
      .mrs-cell--zero{background:var(--surface2);color:var(--text-muted)}
      .mrs-cell--row{outline:2px solid #f59e0b;outline-offset:1px}
      .mrs-cell--now{box-shadow:0 0 0 3px #fbbf24}
      .mrs-heights{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
      .mrs-height{min-width:36px;padding:6px 4px;border-radius:6px;display:flex;flex-direction:column;align-items:center;border:1px solid var(--border);background:var(--surface2);font-size:12px}
      .mrs-height span{font-size:10px;color:var(--text-muted)}
      .mrs-height--stack{border:2px solid #7c3aed;background:#ede9fe;color:#0f172a;}
      .mrs-height--span{background:#bae6fd;color:#0f172a;}
      .mrs-height--popped{border:2px solid #dc2626}
      .mrs-height--reading{background:#fde68a;color:#0f172a;}
      .mrs-legend{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .mrs-summary{margin:0;font-size:13px}
      .mrs-message{margin:0;padding:8px 10px;border-radius:6px;border:1px solid #0891b2;font-size:12px}
    `}</style>
  </div>
}
