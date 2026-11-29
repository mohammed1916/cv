// Unique scene for Problem 511: the activity table grouped by player, with the
// current group's date order and the first-login cards. Reads only run and step.
export default function GamePlayAnalysisIScene({ run, step }) {
  const rows = run.input
  const ordered = step.ordered ?? []
  const orderPosition = index => ordered.indexOf(index)
  return <div className="gpa1-scene">
    <section aria-label="Activity rows">
      <h4>Activity rows ({rows.length})</h4>
      {rows.length === 0 ? <span className="gpa1-empty">no rows</span> : <table className="gpa1-table">
        <thead><tr><th>Row</th><th>Player</th><th>Event date</th><th>Order in group</th></tr></thead>
        <tbody>
          {rows.map((row, index) => {
            const inGroup = step.player != null && row.player_id === step.player
            const position = orderPosition(index)
            const classes = [
              index === step.rowIndex ? 'gpa1-row--current' : '',
              inGroup ? 'gpa1-row--group' : '',
            ].join(' ')
            return <tr key={index} className={classes}>
              <td>{index}</td>
              <td>{row.player_id}</td>
              <td>{row.event_date}</td>
              <td>{position < 0 ? '–' : position === 0 ? '1 (kept)' : position + 1}</td>
            </tr>
          })}
        </tbody>
      </table>}
    </section>
    <section aria-label="First logins kept so far">
      <h4>First logins ({step.kept.length})</h4>
      <div className="gpa1-cards">
        {step.kept.length === 0 ? <span className="gpa1-empty">none kept yet</span>
          : step.kept.map(entry => <div key={entry.player_id} className="gpa1-card">
            <strong>Player {entry.player_id}</strong><span>{entry.first_login}</span>
          </div>)}
      </div>
    </section>
    <style>{`
      .gpa1-scene{display:flex;flex-direction:column;gap:12px}
      .gpa1-scene h4{margin:0 0 6px;font-size:12px}
      .gpa1-table{border-collapse:collapse;width:100%;font-size:12px}
      .gpa1-table th,.gpa1-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .gpa1-row--group td{background:#fef3c7;color:#0f172a;}
      .gpa1-row--current td{background:#fde68a;font-weight:700;color:#0f172a;}
      .gpa1-cards{display:flex;gap:8px;flex-wrap:wrap}
      .gpa1-card{padding:8px 10px;border:1px solid #f59e0b;border-radius:6px;background:#fef3c7;font-size:12px;display:flex;flex-direction:column;gap:2px;color:#0f172a;}
      .gpa1-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
