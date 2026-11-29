// Unique scene for Problem 54: the grid with visit order numbers, the shrinking unvisited region,
// and the cell being visited. It reads only the frame it is given.
export default function SpiralMatrixScene({ run, step }) {
  const matrix = run.input
  const rows = matrix.length
  const cols = rows === 0 ? 0 : matrix[0].length
  const order = new Map(step.visited.map(([row, col], index) => [`${row},${col}`, index + 1]))
  const regionEmpty = step.top > step.bottom || step.left > step.right
  const inRegion = (row, col) => !regionEmpty && row >= step.top && row <= step.bottom && col >= step.left && col <= step.right

  if (rows === 0 || cols === 0) {
    return <div className="sm2-scene"><p className="sm2-empty">The matrix is empty, so the spiral is empty.</p></div>
  }

  return <div className="sm2-scene">
    <section aria-label="Matrix">
      <h4>Matrix ({rows}×{cols}); number = visit order</h4>
      <div className="sm2-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {matrix.map((line, row) => line.map((value, col) => {
          const key = `${row},${col}`
          const visitNumber = order.get(key)
          const current = step.cell && step.cell[0] === row && step.cell[1] === col
          const unvisited = !order.has(key)
          return <div key={key}
            role="gridcell"
            aria-label={`row ${row}, column ${col}, value ${value}${visitNumber ? `, visit ${visitNumber}` : ''}`}
            className={`sm2-cell${visitNumber ? ' sm2-cell--done' : ''}${current ? ' sm2-cell--current' : ''}${unvisited && inRegion(row, col) ? ' sm2-cell--region' : ''}`}>
            <strong>{value}</strong>
            {visitNumber && <small>#{visitNumber}</small>}
          </div>
        }))}
      </div>
      <p className="sm2-legend">
        <span className="sm2-key sm2-key--region">unvisited region</span>
        <span className="sm2-key sm2-key--done">visited</span>
        <span className="sm2-key sm2-key--current">visiting now</span>
      </p>
    </section>

    <section aria-label="Boundaries">
      <dl className="sm2-bounds">
        <div><dt>top</dt><dd>{step.top}</dd></div>
        <div><dt>bottom</dt><dd>{step.bottom}</dd></div>
        <div><dt>left</dt><dd>{step.left}</dd></div>
        <div><dt>right</dt><dd>{step.right}</dd></div>
        <div><dt>values so far</dt><dd>{step.result.length}</dd></div>
      </dl>
      {step.skipped && <p className="sm2-note" role="status">That side was skipped, so no cell is visited twice.</p>}
    </section>

    <style>{`
      .sm2-scene{display:flex;flex-direction:column;gap:12px}
      .sm2-scene h4{margin:0 0 6px;font-size:12px}
      .sm2-grid{display:grid;gap:3px;width:100%;max-width:380px}
      .sm2-cell{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:40px;border:1px solid var(--border);border-radius:4px;background:#f8fafc;color:#111827;font-size:13px}
      .sm2-cell strong{font-size:14px}
      .sm2-cell small{position:absolute;top:1px;right:3px;font-size:9px;color:#1e3a8a;font-weight:700}
      .sm2-cell--region{background:#eef2ff;color:#0f172a;}
      .sm2-cell--done{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .sm2-cell--current{outline:3px solid #f59e0b;outline-offset:-3px;background:#fef3c7;font-weight:700;color:#0f172a;}
      .sm2-legend{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 0;font-size:11px}
      .sm2-key{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .sm2-key--region{background:#eef2ff;color:#0f172a;}
      .sm2-key--done{background:#dcfce7;color:#0f172a;}
      .sm2-key--current{background:#fef3c7;color:#0f172a;}
      .sm2-bounds{display:flex;gap:8px;flex-wrap:wrap;margin:0;font-size:12px}
      .sm2-bounds div{padding:6px 8px;border:1px solid var(--border);border-radius:6px;min-width:70px}
      .sm2-bounds dt{color:var(--text-muted);font-size:11px}
      .sm2-bounds dd{margin:0;font-weight:600}
      .sm2-note,.sm2-empty{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
