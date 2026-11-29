// Unique scene for Problem 262 (SQL problem, simulated): ban list, the trip being read, and the per-day
// counters. It reads only the frame it is given.
export default function TripsAndUsersScene({ run, step }) {
  const trips = run.input[0]
  const skipped = step.phase === 'skip'
  const current = step.index
  const bannedSet = new Set(step.banned)
  const days = step.daily

  return <div className="tu-scene">
    <section aria-label="Banned users">
      <h4>Banned users ({step.banned.length})</h4>
      <div className="tu-chips">
        {step.banned.length === 0 ? <span className="tu-empty">none</span>
          : step.banned.map(id => <span key={id} className="tu-chip tu-chip--banned">user {id}</span>)}
      </div>
    </section>
    <section aria-label="Trips">
      <h4>Trips read so far</h4>
      <ol className="tu-trips">
        {trips.map((trip, index) => {
          const seen = index <= current || (step.phase === 'done')
          const excluded = bannedSet.has(trip.client_id) || bannedSet.has(trip.driver_id)
          const cls = [
            'tu-trip',
            index === current ? 'tu-trip--current' : '',
            seen && excluded ? 'tu-trip--excluded' : '',
            seen && !excluded && trip.status !== 'completed' ? 'tu-trip--cancelled' : '',
          ].join(' ')
          return <li key={trip.id ?? index} className={cls}>
            <span>{trip.request_at}</span> client {trip.client_id} · driver {trip.driver_id} · {trip.status}
            {seen && excluded ? ' (excluded: banned party)' : ''}
          </li>
        })}
      </ol>
    </section>
    <section aria-label="Day counters">
      <h4>Cancelled / total by day{skipped ? ' (this trip is skipped)' : ''}</h4>
      {days.length === 0 ? <span className="tu-empty">no counted trips yet</span>
        : <table className="tu-table">
          <thead><tr><th>day</th><th>cancelled</th><th>total</th><th>rate</th></tr></thead>
          <tbody>{days.map(row => <tr key={row.day}>
            <td>{row.day}</td><td>{row.cancelled}</td><td>{row.total}</td>
            <td>{step.output ? (step.output.find(entry => entry.day === row.day)?.rate ?? '') : (row.total ? (Math.floor((200 * row.cancelled + row.total) / (2 * row.total)) / 100).toFixed(2) : '')}</td>
          </tr>)}</tbody>
        </table>}
    </section>
    <style>{`
      .tu-scene{display:flex;flex-direction:column;gap:12px}
      .tu-scene h4{margin:0 0 6px;font-size:12px}
      .tu-chips{display:flex;flex-wrap:wrap;gap:6px}
      .tu-chip{padding:3px 8px;border-radius:4px;font-size:12px}
      .tu-chip--banned{background:#fee2e2;color:#991b1b;border:1px solid #fca5a5}
      .tu-empty{color:var(--text-muted);font-size:12px}
      .tu-trips{margin:0;padding-left:20px;font-size:12px;display:flex;flex-direction:column;gap:3px}
      .tu-trip{padding:2px 4px;border-radius:3px}
      .tu-trip--current{background:#fef3c7;font-weight:700;color:#0f172a;}
      .tu-trip--excluded{color:#9ca3af;text-decoration:line-through}
      .tu-trip--cancelled{background:#fee2e2;color:#0f172a;}
      .tu-table{border-collapse:collapse;font-size:12px}
      .tu-table th,.tu-table td{border:1px solid var(--border);padding:3px 8px;text-align:right}
      .tu-table th:first-child,.tu-table td:first-child{text-align:left}
    `}</style>
  </div>
}
