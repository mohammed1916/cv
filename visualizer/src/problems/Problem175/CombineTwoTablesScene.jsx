// Unique scene for Problem 175: the Person and Address tables, the row being matched, and the joined
// output growing beside them. Each frame carries its own copy of the emitted rows.
export default function CombineTwoTablesScene({ run, step }) {
  const { person, address } = run.input
  const matchedAddress = new Set(step.matches)
  const personRow = step.personIndex == null ? null : person[step.personIndex]?.personId
  const label = value => (value === null ? 'NULL' : String(value))
  return <div className="ct-scene">
    <p className="ct-message" role="status">{step.message}</p>
    <div className="ct-tables">
      <section aria-label="Person table">
        <h4>Person</h4>
        <table className="ct-table">
          <thead><tr><th>personId</th><th>firstName</th><th>lastName</th></tr></thead>
          <tbody>{person.map((row, index) => <tr key={row.personId} className={index === step.personIndex ? 'is-current' : ''}>
            <td>{row.personId}</td><td>{row.firstName}</td><td>{row.lastName}</td>
          </tr>)}</tbody>
        </table>
      </section>
      <section aria-label="Address table">
        <h4>Address</h4>
        <table className="ct-table">
          <thead><tr><th>addressId</th><th>personId</th><th>city</th><th>state</th></tr></thead>
          <tbody>{address.length === 0 ? <tr><td colSpan={4} className="ct-empty">no rows</td></tr>
            : address.map(row => <tr key={row.addressId} className={matchedAddress.has(row.addressId) && row.personId === personRow ? 'is-matched' : ''}>
              <td>{row.addressId}</td><td>{row.personId}</td><td>{row.city}</td><td>{row.state}</td>
            </tr>)}</tbody>
        </table>
      </section>
    </div>
    <section aria-label="Joined result so far">
      <h4>Result so far ({step.emitted.length} of {run.result.length} rows)</h4>
      {step.emitted.length === 0 ? <p className="ct-empty">no rows yet</p>
        : <table className="ct-table ct-result">
          <thead><tr><th>firstName</th><th>lastName</th><th>city</th><th>state</th></tr></thead>
          <tbody>{step.emitted.map((row, index) => <tr key={index} className={index === step.emitted.length - 1 && step.phase !== 'person' ? 'is-new' : ''}>
            {row.map((value, column) => <td key={column} className={value === null ? 'is-null' : ''}>{label(value)}</td>)}
          </tr>)}</tbody>
        </table>}
    </section>
    <style>{`
      .ct-scene{display:flex;flex-direction:column;gap:10px}
      .ct-scene h4{margin:0 0 6px;font-size:12px}
      .ct-message{margin:0;font-size:13px;font-weight:600}
      .ct-tables{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
      .ct-table{width:100%;border-collapse:collapse;font-size:12px}
      .ct-table th,.ct-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .ct-table th{background:var(--surface);font-weight:700}
      .ct-table tr.is-current td{background:#fde68a;font-weight:700;color:#0f172a;}
      .ct-table tr.is-matched td{background:#dbeafe;color:#0f172a;}
      .ct-table tr.is-new td{background:#dcfce7;color:#0f172a;}
      .ct-table td.is-null{color:#b45309;font-style:italic}
      .ct-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
