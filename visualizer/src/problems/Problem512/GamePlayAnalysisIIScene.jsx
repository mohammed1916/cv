// Unique scene for Problem 512: the activity table grouped by player, with the
// date order that decides which row's device is kept. Reads only run and step.
export default function GamePlayAnalysisIIScene({ run, step }) {
  const rows = run.input
  const ordered = step.ordered ?? []
  return <div className="gpa2-scene">
    <section aria-label="Activity rows">
      <h4>Activity rows ({rows.length})</h4>
      {rows.length === 0 ? <span className="gpa2-empty">no rows</span> : <table className="gpa2-table">
        <thead><tr><th>Row</th><th>Player</th><th>Device</th><th>Event date</th><th>Order in group</th></tr></thead>
        <tbody>
          {rows.map((row, index) => {
            const position = ordered.indexOf(index)
            const classes = [
              index === step.rowIndex ? 'gpa2-row--current' : '',
              step.player != null && row.player_id === step.player ? 'gpa2-row--group' : '',
            ].join(' ')
            return <tr key={index} className={classes}>
              <td>{index}</td>
              <td>{row.player_id}</td>
              <td>{row.device_id}</td>
              <td>{row.event_date}</td>
              <td>{position < 0 ? '–' : position === 0 ? '1 (device kept)' : position + 1}</td>
            </tr>
          })}
        </tbody>
      </table>}
    </section>
    <section aria-label="First devices kept so far">
      <h4>First devices ({step.kept.length})</h4>
      <div className="gpa2-cards">
        {step.kept.length === 0 ? <span className="gpa2-empty">none kept yet</span>
          : step.kept.map(entry => <div key={entry.player_id} className="gpa2-card">
            <strong>Player {entry.player_id}</strong><span>device {entry.device_id}</span>
          </div>)}
      </div>
    </section>
    <style>{`
      .gpa2-scene{display:flex;flex-direction:column;gap:12px}
      .gpa2-scene h4{margin:0 0 6px;font-size:12px}
      .gpa2-table{border-collapse:collapse;width:100%;font-size:12px}
      .gpa2-table th,.gpa2-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .gpa2-row--group td{background:#d1fae5;color:#0f172a;}
      .gpa2-row--current td{background:#a7f3d0;font-weight:700;color:#0f172a;}
      .gpa2-cards{display:flex;gap:8px;flex-wrap:wrap}
      .gpa2-card{padding:8px 10px;border:1px solid #10b981;border-radius:6px;background:#d1fae5;font-size:12px;display:flex;flex-direction:column;gap:2px;color:#0f172a;}
      .gpa2-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
