// Unique scene for Problem 183: the Customers rows with their join status, and the kept names.
// It reads only the frame it is given, so seeking backward needs no history.
const STATUS_LABEL = {
  pending: 'not yet',
  checking: 'joining',
  excluded: 'has order',
  kept: 'NULL order: kept',
}

export default function CustomersWhoNeverOrderScene({ run, step }) {
  return <div className="cwno-scene">
    <section aria-label="Customers table">
      <h4>Customers (left side of LEFT JOIN)</h4>
      <table className="cwno-table">
        <thead><tr><th>id</th><th>name</th><th>orders matched</th><th>state</th></tr></thead>
        <tbody>
          {step.rows.map((row, index) => <tr key={row.id}
            className={`${index === step.current ? 'cwno-current ' : ''}cwno-${row.status}`}>
            <td>{row.id}</td>
            <td>{row.name}</td>
            <td>{row.orderCount}</td>
            <td>{STATUS_LABEL[row.status]}</td>
          </tr>)}
        </tbody>
      </table>
    </section>
    <section aria-label="Matched orders">
      <h4>Order side of the current row</h4>
      <div className="cwno-chips">
        {step.current < 0 ? <span className="cwno-empty">no row selected</span>
          : step.matchedOrderIds.length === 0 ? <span className="cwno-null">NULL (o.id IS NULL)</span>
          : step.matchedOrderIds.map(id => <span key={id} className="cwno-chip">order {id}</span>)}
      </div>
    </section>
    <section aria-label="Kept customers">
      <h4>Result: kept customers ({step.kept.length} of {run.result.length})</h4>
      <div className="cwno-chips">
        {step.kept.length === 0 ? <span className="cwno-empty">none kept yet</span>
          : step.kept.map(name => <span key={name} className="cwno-kept">{name}</span>)}
      </div>
    </section>
    <style>{`
      .cwno-scene{display:flex;flex-direction:column;gap:12px}
      .cwno-scene h4{margin:0 0 6px;font-size:12px}
      .cwno-table{width:100%;border-collapse:collapse;font-size:12px}
      .cwno-table th,.cwno-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .cwno-current{outline:2px solid #0ea5e9}
      .cwno-checking td{background:#dbeafe;color:#0f172a;}
      .cwno-excluded td{color:var(--text-muted)}
      .cwno-kept td{background:#f0fdf4;font-weight:700;color:#0f172a;}
      .cwno-chips{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .cwno-chip,.cwno-kept,.cwno-null{padding:4px 8px;border-radius:4px;font-size:12px}
      .cwno-chip{border:1px solid #0ea5e9;background:#dbeafe;color:#1e40af}
      .cwno-null{border:1px dashed var(--border)}
      .cwno-kept{border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:700}
      .cwno-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
