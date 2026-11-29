// Unique scene for Problem 182: the Person rows, a count per email that grows as rows are read,
// and the duplicated emails reported so far. Reads only the frame it is given.
export default function DuplicateEmailsScene({ step }) {
  return <div className="de-scene">
    <section aria-label="Person rows">
      <h4>Person rows</h4>
      <div className="de-rows">
        {step.rows.map(row => <span key={row.id} className={`de-row${row.email === step.current ? ' de-row--current' : ''}`}>
          <small>id {row.id}</small>{row.email}
        </span>)}
      </div>
    </section>
    <section aria-label="Count per email">
      <h4>Count per email</h4>
      {step.counts.length === 0 ? <p className="de-empty">No counts yet.</p>
        : <table className="de-table">
          <thead><tr><th>email</th><th>count</th><th>reported</th></tr></thead>
          <tbody>
            {step.counts.map(entry => <tr key={entry.email}
              className={entry.email === step.current ? 'de-row--current' : ''}>
              <td>{entry.email}</td>
              <td className={entry.count > 1 ? 'de-many' : ''}>{entry.count}</td>
              <td>{entry.count > 1 ? 'yes (count above 1)' : 'no'}</td>
            </tr>)}
          </tbody>
        </table>}
    </section>
    <section aria-label="Reported emails">
      <h4>Reported emails</h4>
      <div className="de-output">
        {step.output.length === 0 ? <span className="de-empty">none yet</span>
          : step.output.map(email => <span key={email} className="de-out">{email}</span>)}
      </div>
    </section>
    <style>{`
      .de-scene{display:flex;flex-direction:column;gap:12px}
      .de-scene h4{margin:0 0 6px;font-size:12px}
      .de-rows,.de-output{display:flex;gap:6px;flex-wrap:wrap;padding:6px;border-radius:4px;background:var(--surface);min-height:34px}
      .de-row{display:flex;flex-direction:column;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px}
      .de-row small{font-size:10px;color:var(--text-muted)}
      .de-row--current{background:#fed7aa;border-color:#c2410c;color:#0f172a;}
      .de-table{border-collapse:collapse;font-size:12px}
      .de-table th,.de-table td{border:1px solid var(--border);padding:4px 10px;text-align:left}
      .de-table tr.de-row--current td{background:#fed7aa;color:#0f172a;}
      .de-many{font-weight:700;color:#c2410c}
      .de-out{padding:4px 10px;border:1px solid #fdba74;border-radius:4px;background:#fff7ed;color:#9a3412;font-weight:700;font-family:monospace;font-size:12px}
      .de-empty{color:var(--text-muted);font-size:12px;margin:0}
    `}</style>
  </div>
}
