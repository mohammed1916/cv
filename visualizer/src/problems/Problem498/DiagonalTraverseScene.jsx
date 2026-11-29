import { visitOrder } from './algorithm'

// Unique scene for Problem 498: the matrix with the active diagonal, its walk direction and visit numbers.
// It reads only the step it is given, so seeking backward needs no history.
export default function DiagonalTraverseScene({ run, step }) {
  const mat = run.input
  const rows = mat.length
  const cols = rows ? mat[0].length : 0
  const visitNumber = new Map()
  visitOrder(rows, cols).slice(0, step.result.length).forEach(([r, c], index) => visitNumber.set(`${r},${c}`, index + 1))

  return <div className="dz-scene">
    <p className="dz-note">Even diagonals walk up-right. Odd diagonals walk down-left. Numbers show the order of appends.</p>
    <p className="dz-status" role="status">
      Diagonal d = {step.d ?? '–'} · direction: {step.dir ?? '–'}
    </p>
    <div className="dz-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(38px, 1fr))` }} aria-label="Matrix cells">
      {mat.map((row, r) => row.map((value, c) => {
        const key = `${r},${c}`
        const onDiagonal = step.d !== null && r + c === step.d
        const current = step.r === r && step.c === c
        const visited = visitNumber.has(key)
        const className = ['dz-cell', onDiagonal && 'dz-cell--diagonal', visited && 'dz-cell--visited', current && 'dz-cell--current']
          .filter(Boolean).join(' ')
        return <div key={key} className={className} aria-label={`cell ${r},${c} value ${value}`}>
          <strong>{value}</strong>
          {visited && <small>#{visitNumber.get(key)}</small>}
        </div>
      }))}
    </div>
    <section aria-label="Result so far">
      <h4>Result ({step.result.length} of {run.result.length})</h4>
      <div className="dz-result">
        {step.result.length === 0 ? <span className="dz-empty">nothing appended yet</span>
          : step.result.map((value, index) => <span key={index} className={index === step.result.length - 1 ? 'dz-value dz-value--new' : 'dz-value'}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .dz-scene{display:flex;flex-direction:column;gap:10px}
      .dz-note,.dz-status{margin:0;font-size:12px}
      .dz-status{font-weight:700}
      .dz-grid{display:grid;gap:4px}
      .dz-cell{position:relative;min-height:38px;display:flex;flex-direction:column;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:4px;background:var(--surface);font-size:12px}
      .dz-cell small{font-size:10px;color:var(--text-muted)}
      .dz-cell--diagonal{background:#ecfeff;border-color:#06b6d4;color:#0f172a;}
      .dz-cell--visited{background:#dbeafe;border-color:#3b82f6;color:#0f172a;}
      .dz-cell--current{outline:3px solid #f59e0b;outline-offset:1px;background:#fef3c7;color:#0f172a;}
      .dz-scene h4{margin:0 0 6px;font-size:12px}
      .dz-result{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .dz-value{padding:4px 8px;border:1px solid #93c5fd;border-radius:4px;background:#eff6ff;color:#1e40af;font-weight:700}
      .dz-value--new{border:2px solid #2563eb;background:#bfdbfe;color:#0f172a;}
      .dz-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
