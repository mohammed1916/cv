// Unique scene for Problem 48: the grid with the mirror pair being swapped (transpose pass)
// or the row being reversed (second pass), and the pass name.
export default function RotateImageScene({ step }) {
  const { matrix, hi, hj, row, stage } = step
  const n = matrix.length
  const isPair = (r, c) => (r === hi && c === hj) || (r === hj && c === hi)
  const passLabel = stage === 'transpose' ? 'Pass 1 of 2: transpose (mirror across the main diagonal)' : 'Pass 2 of 2: reverse each row'
  return <div className="ri-scene">
    <p className="ri-pass" role="status">{passLabel}</p>
    <div className="ri-grid-wrap">
      <table className="ri-grid" aria-label={`${n} by ${n} matrix`}>
        <tbody>
          {matrix.map((cells, r) => <tr key={r} className={row === r ? 'ri-row--active' : ''}>
            <th className="ri-index">{r}</th>
            {cells.map((value, c) => {
              const diagonal = r === c
              const cls = ['ri-cell', diagonal ? 'ri-cell--diagonal' : '',
                hi !== null && isPair(r, c) ? 'ri-cell--pair' : '',
                hi !== null && r === hi && c === hj ? 'ri-cell--origin' : ''].filter(Boolean).join(' ')
              return <td key={c} className={cls} title={`matrix[${r}][${c}] = ${value}`}>{value}</td>
            })}
          </tr>)}
        </tbody>
        <tfoot>
          <tr>
            <th />
            {Array.from({ length: n }, (_, c) => <th key={c} className="ri-index">{c}</th>)}
          </tr>
        </tfoot>
      </table>
    </div>
    <p className="ri-legend">Diagonal cells (outlined) stay in place. Yellow cells are the pair being swapped; the row in blue is being reversed.</p>
    <style>{`
      .ri-scene{display:flex;flex-direction:column;gap:10px}
      .ri-pass{margin:0;font-size:12px;font-weight:600}
      .ri-grid-wrap{overflow:auto;max-width:100%}
      .ri-grid{border-collapse:separate;border-spacing:4px;font-family:ui-monospace,monospace;font-size:13px}
      .ri-cell{min-width:44px;height:40px;text-align:center;border:1px solid var(--border);border-radius:6px;background:#f8fafc;padding:0 6px;color:#0f172a;}
      .ri-cell--diagonal{outline:2px dashed #94a3b8;outline-offset:-3px}
      .ri-cell--pair{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .ri-cell--origin{box-shadow:inset 0 0 0 2px #b45309}
      .ri-row--active .ri-cell{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .ri-index{font-size:11px;color:var(--text-muted);font-weight:600;padding:0 4px}
      .ri-legend{margin:0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
