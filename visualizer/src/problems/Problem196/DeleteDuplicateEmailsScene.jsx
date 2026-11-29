// Unique scene for Problem 196: the Person table with each row marked as checking, kept, or deleted,
// and the comparison pair for the current step. It reads only the frame it is given.
export default function DeleteDuplicateEmailsScene({ run, step }) {
  const rows = run.input
  const status = id => {
    if (step.kept.includes(id)) return 'kept'
    if (step.marked.includes(id)) return 'marked'
    return 'pending'
  }
  return <div className="dde-scene">
    <section aria-label="Person table">
      <h4>Person table</h4>
      {rows.length === 0 ? <span className="dde-empty">The table is empty.</span> : (
        <table className="dde-table">
          <thead><tr><th>Id</th><th>Email</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map(row => {
              const state = status(row.id)
              const active = row.id === step.p1
              const other = row.id === step.p2
              return <tr key={row.id} className={`dde-row dde-row--${state}${active ? ' dde-row--p1' : ''}${other ? ' dde-row--p2' : ''}`}>
                <td>{row.id}</td>
                <td><code>{row.email}</code></td>
                <td>{active ? 'p1 (checking)' : other ? 'p2 (compared)' : state === 'kept' ? 'kept' : state === 'marked' ? 'marked for delete' : 'not yet'}</td>
              </tr>
            })}
          </tbody>
        </table>
      )}
    </section>
    <section aria-label="Remaining rows">
      <h4>Rows that remain so far ({step.kept.length})</h4>
      <div className="dde-chips">
        {step.kept.length === 0 ? <span className="dde-empty">none yet</span>
          : step.kept.map(id => <span key={id} className="dde-chip dde-chip--kept">id {id}</span>)}
      </div>
    </section>
    <style>{`
      .dde-scene{display:flex;flex-direction:column;gap:12px}
      .dde-scene h4{margin:0 0 6px;font-size:12px}
      .dde-table{border-collapse:collapse;font-size:12px;width:100%}
      .dde-table th,.dde-table td{border:1px solid var(--border);padding:4px 8px;text-align:left}
      .dde-row--kept td{background:#f0fdf4;color:#0f172a;}
      .dde-row--marked td{background:#fef2f2;text-decoration:line-through;opacity:.75;color:#0f172a;}
      .dde-row--p1 td{outline:0;font-weight:700;box-shadow:inset 0 0 0 1px #6366f1}
      .dde-row--p2 td{box-shadow:inset 0 0 0 1px #f59e0b}
      .dde-chips{display:flex;flex-wrap:wrap;gap:4px}
      .dde-chip{padding:3px 8px;border-radius:999px;font-size:12px}
      .dde-chip--kept{border:1px solid #22c55e;background:#dcfce7;color:#166534}
      .dde-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
