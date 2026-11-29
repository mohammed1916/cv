// Unique scene for Problem 240: the matrix with the eliminated rows and columns, the current cell and the path.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SearchA2dMatrixIiScene({ run, step }) {
  const matrix = run.input.matrix
  const rows = matrix.length
  const cols = matrix[0].length
  const inRange = step.row >= 0 && step.row < rows && step.col >= 0 && step.col < cols
  const eliminated = (r, c) => r < step.row || c > step.col
  return <div className="s2m-scene">
    <section aria-label="Matrix grid">
      <h4>Matrix (target {run.input.target})</h4>
      <div className="s2m-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(34px, 1fr))` }}>
        {matrix.flatMap((row, r) => row.map((value, c) => {
          const current = inRange && r === step.row && c === step.col
          const dropped = eliminated(r, c)
          const cls = ['s2m-cell',
            dropped ? 's2m-cell--dropped' : '',
            current ? 's2m-cell--current' : '',
            current && step.found ? 's2m-cell--found' : ''].join(' ')
          return <div key={`${r}-${c}`} className={cls} aria-label={`row ${r} column ${c} value ${value}${dropped ? ' eliminated' : ''}`}>
            <span>{value}</span>
          </div>
        }))}
      </div>
      <p className="s2m-legend">Gold: current cell. Grey: row or column already eliminated (rows above the pointer, columns right of it). Green: match.</p>
    </section>
    <section aria-label="Pointer">
      <h4>Pointer</h4>
      <p className="s2m-state">
        {inRange ? <>row {step.row}, column {step.col}{step.value !== null && step.value !== undefined ? <>: value {step.value}</> : null}</>
          : <>outside the matrix</>}
      </p>
      <p className="s2m-state">Result so far: {step.found === true ? 'true' : step.found === false ? 'false' : 'searching'}</p>
    </section>
    <style>{`
      .s2m-scene{display:flex;flex-direction:column;gap:12px}
      .s2m-scene h4{margin:0 0 6px;font-size:12px}
      .s2m-grid{display:grid;gap:4px}
      .s2m-cell{display:flex;align-items:center;justify-content:center;min-height:34px;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-size:12px;font-weight:600}
      .s2m-cell--dropped{opacity:.4;background:#f3f4f6;color:#0f172a;}
      .s2m-cell--current{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .s2m-cell--found{background:#86efac;border-color:#15803d;color:#0f172a;}
      .s2m-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .s2m-state{margin:0 0 4px;font-size:12px}
    `}</style>
  </div>
}
