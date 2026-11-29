// Unique scene for Problem 118: the triangle as centred rows, with the row being built and its two parents marked.
export default function PascalTriangleScene({ run, step }) {
  const total = run.input
  const rows = step.rows
  const building = step.currentRow
  const cell = step.cell
  const rowCount = Math.max(total, 1)
  return <div className="pt-scene">
    <p className="pt-msg">{building === null ? 'Finished rows are shown; the list grows one row at a time.' : `Building row ${building + 1} of ${total}.`}</p>
    <div className="pt-triangle" aria-label="Pascal triangle built so far">
      {Array.from({ length: rowCount }, (_, r) => {
        const finished = rows[r]
        const values = finished ?? (building === r && step.current ? step.current : null)
        return <div className="pt-row" key={r}>
          {values ? values.map((value, c) => {
            const isCurrent = building === r && cell === c
            // The two parents of the entry being computed sit in the row above.
            const isParent = building !== null && cell !== null && r === building - 1 && (c === cell - 1 || c === cell)
            const isPending = building === r && !finished && value === 1 && c > 0 && c < r && (cell === null || c > cell)
            return <span key={c} className={`pt-cell${isCurrent ? ' pt-cell--current' : ''}${isParent ? ' pt-cell--parent' : ''}${isPending ? ' pt-cell--pending' : ''}${building === r ? ' pt-cell--row' : ''}`}>{value}</span>
          }) : <span className="pt-empty">{r + 1}</span>}
        </div>
      })}
    </div>
    <style>{`
      .pt-scene{display:flex;flex-direction:column;gap:10px}
      .pt-msg{margin:0;font-size:13px}
      .pt-triangle{display:flex;flex-direction:column;align-items:center;gap:4px;overflow:auto}
      .pt-row{display:flex;gap:4px;justify-content:center;min-height:26px}
      .pt-cell{min-width:30px;padding:3px 5px;text-align:center;border:1px solid var(--border);border-radius:4px;font-size:12px;background:var(--surface)}
      .pt-cell--row{border-color:#94a3b8}
      .pt-cell--pending{color:var(--text-muted);background:transparent;border-style:dashed}
      .pt-cell--parent{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .pt-cell--current{background:#fde68a;border-color:#d97706;font-weight:700;color:#0f172a;}
      .pt-empty{color:var(--text-muted);font-size:11px;padding:3px 5px}
    `}</style>
  </div>
}
