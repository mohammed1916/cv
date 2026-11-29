// Unique scene for Problem 569: the table partitioned by company, each group ranked by salary and id,
// the group count and median bounds, and the row currently tested. It reads only the frame it is given.
export default function MedianEmployeeSalaryScene({ run, step }) {
  const companies = Object.keys(step.groups)
  const keptIds = new Set(step.kept.map(row => row.id))
  return <div className="median-scene">
    <p className="median-note">Simulated SQL: PARTITION BY company, ORDER BY salary, id, then keep rn between cnt / 2 and cnt / 2 + 1. This is a procedural emulation, not a SQL engine.</p>
    <div className="median-groups">
      {companies.length === 0 ? <span className="median-empty">No rows loaded yet.</span> : companies.map(company => {
        const bound = step.bounds[company]
        return <section key={company} className="median-group" aria-label={`Company ${company}`}>
          <h4>{company}{step.counts[company] !== undefined ? ` · cnt ${step.counts[company]}` : ''}</h4>
          {bound && <p className="median-bound">keep rn {bound.lo} to {bound.hi}</p>}
          <table>
            <thead><tr><th>rn</th><th>id</th><th>salary</th><th>status</th></tr></thead>
            <tbody>{step.groups[company].map(member => {
              const isCurrent = step.current && step.current.id === member.id && step.current.company === company
              const kept = keptIds.has(member.id) && step.kept.some(row => row.id === member.id && row.company === company)
              const status = isCurrent && step.current.keep !== null ? (step.current.keep ? 'median' : 'out') : (kept ? 'median' : '')
              return <tr key={member.id} className={[isCurrent ? 'median-row--current' : '', status === 'median' ? 'median-row--kept' : ''].join(' ')}>
                <td>{member.rn ?? '·'}</td><td>{member.id}</td><td>{member.salary}</td><td>{status || 'pending'}</td>
              </tr>
            })}</tbody>
          </table>
        </section>
      })}
    </div>
    <section aria-label="Output so far">
      <h4>Kept rows ({step.kept.length}) {step.phase === 'done' ? '· ordered by company, salary' : ''}</h4>
      <div className="median-kept">{step.kept.length === 0 ? <span className="median-empty">none kept yet</span>
        : step.kept.map(row => <span key={`${row.company}-${row.id}`} className="median-chip">{row.id} · {row.company} · {row.salary}</span>)}</div>
    </section>
    <style>{`
      .median-scene{display:flex;flex-direction:column;gap:12px;padding:8px}
      .median-note{margin:0;font-size:12px;color:var(--text-muted,#555)}
      .median-groups{display:flex;gap:12px;flex-wrap:wrap}
      .median-group{border:1px solid var(--border,#d1d5db);border-radius:8px;padding:8px;min-width:180px}
      .median-group h4{margin:0 0 4px;font-size:13px}
      .median-group table{border-collapse:collapse;font-size:12px;width:100%}
      .median-group th,.median-group td{border-bottom:1px solid var(--border,#e5e7eb);padding:3px 6px;text-align:left}
      .median-bound{margin:0 0 4px;font-size:11px;color:#6d28d9}
      .median-row--current{background:#fef3c7;color:#0f172a;}
      .median-row--kept td:last-child{color:#15803d;font-weight:700}
      .median-kept{display:flex;gap:6px;flex-wrap:wrap}
      .median-chip{padding:4px 8px;border:1px solid #22c55e;background:#dcfce7;border-radius:4px;font-size:12px;color:#0f172a;}
      .median-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
