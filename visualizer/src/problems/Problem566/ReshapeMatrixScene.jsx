// Unique scene for Problem 566: the original matrix read in row-major order into a flat strip,
// then the r x c grid filled from that strip. It reads only the frame it is given.
export default function ReshapeMatrixScene({ run, step }) {
  const { mat, r, c } = run.input
  const [srcRow, srcCol] = step.source ?? []
  const filledCount = step.flat.length
  const cellIndex = step.flatIndex
  const unchanged = step.phase === 'reject' || (step.phase === 'done' && step.flat.length === 0)
  return <div className="reshape-scene">
    <div className="reshape-row">
      <section aria-label="Original matrix">
        <h4>Original {mat.length}×{mat[0].length}</h4>
        <table className="reshape-grid"><tbody>
          {mat.map((row, i) => <tr key={i}>{row.map((value, j) => {
            const read = i * mat[0].length + j < filledCount
            const current = i === srcRow && j === srcCol
            return <td key={j} className={`${read ? 'rs-read' : ''} ${current ? 'rs-current' : ''}`}>{value}</td>
          })}</tr>)}</tbody></table>
      </section>
      <section aria-label="Flat list">
        <h4>Flat list ({filledCount} of {mat.length * mat[0].length})</h4>
        <div className="reshape-flat">
          {step.flat.length === 0 ? <span className="rs-empty">empty</span>
            : step.flat.map((value, k) => <span key={k} className={k === cellIndex ? 'rs-flat rs-flat--used' : 'rs-flat'}>{value}</span>)}
        </div>
      </section>
    </div>
    <section aria-label="Reshaped result">
      <h4>{unchanged ? 'Result (original shape kept)' : `Result ${r}×${c}`}</h4>
      {step.result ? <table className="reshape-grid"><tbody>
        {step.result.map((row, i) => <tr key={i}>{row.map((value, j) => (
          <td key={j} className={i === step.cell?.[0] && j === step.cell?.[1] ? 'rs-current' : value === null ? 'rs-empty-cell' : 'rs-placed'}>{value ?? ''}</td>
        ))}</tr>)}</tbody></table>
        : <p className="rs-empty">{step.phase === 'reject' ? 'Cell counts differ, so the original matrix is returned.' : 'Not allocated yet.'}</p>}
    </section>
    <p className="rs-message">{step.phase === 'fill' ? `Cell (${step.cell[0]}, ${step.cell[1]}) reads flat[${step.flatIndex}].` : ''}</p>
    <style>{`
      .reshape-scene{display:flex;flex-direction:column;gap:12px;padding:8px}
      .reshape-scene h4{margin:0 0 6px;font-size:12px}
      .reshape-row{display:flex;gap:16px;flex-wrap:wrap}
      .reshape-grid{border-collapse:separate;border-spacing:4px}
      .reshape-grid td{min-width:36px;height:34px;text-align:center;border:1px solid var(--border,#d1d5db);border-radius:4px;font-weight:700;background:var(--surface2,#fff)}
      .reshape-grid .rs-read{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .reshape-grid .rs-current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .reshape-grid .rs-placed{background:#dbeafe;border-color:#3b82f6;color:#0f172a;}
      .reshape-grid .rs-empty-cell{color:var(--text-muted,#9ca3af);background:transparent;border-style:dashed}
      .reshape-flat{display:flex;gap:4px;flex-wrap:wrap;min-height:34px}
      .rs-flat{padding:6px 8px;border:1px solid #3b82f6;border-radius:4px;background:#dbeafe;font-weight:700;color:#0f172a;}
      .rs-flat--used{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .rs-empty{color:var(--text-muted,#6b7280);font-size:12px}
      .rs-message{margin:0;font-size:12px;color:var(--text-muted,#555)}
    `}</style>
  </div>
}
