// Unique scene for Problem 584: the Customer table with a row-by-row predicate.
// It reads only the frame it is given (statuses, included, result), so seeking needs no history.
const LABELS = { pending: 'Not read yet', current: 'Reading', include: 'Include', exclude: 'Exclude' }

export default function FindCustomerRefereeScene({ run, step }) {
  const customers = run.input.customers
  return <div className="fcr-scene">
    <p className="fcr-predicate">
      SQL predicate: <code>referee_id IS NULL OR referee_id &lt;&gt; {step.refereeId}</code>
    </p>
    <div className="fcr-table-wrap">
      <table className="fcr-table" aria-label="Customer table">
        <thead><tr><th>ID</th><th>Name</th><th>Referee ID</th><th>Status</th></tr></thead>
        <tbody>
          {customers.length === 0 && <tr><td colSpan={4} className="fcr-empty">Empty table</td></tr>}
          {customers.map((customer, index) => {
            const status = step.statuses[index]
            return <tr key={customer.id} className={`fcr-row fcr-row--${status}`}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.referee_id === null ? <span className="fcr-null">NULL</span> : customer.referee_id}</td>
              <td><span className="fcr-status">{LABELS[status]}</span></td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
    <section aria-label="Result so far">
      <h4>Result ({step.result.length})</h4>
      <div className="fcr-results">
        {step.result.length === 0 ? <span className="fcr-empty">no rows kept yet</span>
          : step.result.map((name, index) => <span key={`${index}-${name}`} className="fcr-chip">{name}</span>)}
      </div>
    </section>
    <style>{`
      .fcr-scene{display:flex;flex-direction:column;gap:10px;font-size:13px}
      .fcr-predicate{margin:0;color:var(--text-muted)}
      .fcr-predicate code{font-size:12px}
      .fcr-table-wrap{overflow-x:auto}
      .fcr-table{width:100%;border-collapse:collapse}
      .fcr-table th,.fcr-table td{padding:6px 8px;border-bottom:1px solid var(--border);text-align:left}
      .fcr-row--current{background:rgba(34,197,94,.18);font-weight:600}
      .fcr-row--include .fcr-status{color:#15803d;font-weight:700}
      .fcr-row--exclude{opacity:.7}
      .fcr-row--exclude .fcr-status{color:#b91c1c;font-weight:700}
      .fcr-null{font-style:italic;color:#7c3aed}
      .fcr-scene h4{margin:0 0 6px;font-size:12px}
      .fcr-results{display:flex;flex-wrap:wrap;gap:6px;min-height:28px}
      .fcr-chip{padding:4px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .fcr-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
