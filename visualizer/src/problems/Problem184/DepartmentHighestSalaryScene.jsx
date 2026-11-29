// Unique scene for Problem 184: the Employee rows, the department MAX subquery being scanned,
// and the rows returned so far. It reads only the frame it is given.
const STATUS_LABEL = {
  pending: 'not yet',
  checking: 'outer row',
  kept: 'equals MAX: kept',
  dropped: 'below MAX (or no department)',
}

export default function DepartmentHighestSalaryScene({ run, step }) {
  return <div className="dhs-scene">
    <section aria-label="Employee table">
      <h4>Employee (outer row and subquery scan)</h4>
      <table className="dhs-table">
        <thead><tr><th>name</th><th>dept</th><th>salary</th><th>state</th></tr></thead>
        <tbody>
          {step.rows.map((row, index) => {
            const inScan = step.probe === index
            const sameGroup = step.current >= 0 && row.departmentId === run.input.employees[step.current].departmentId
            return <tr key={row.id}
              className={`${index === step.current ? 'dhs-outer ' : ''}${inScan ? 'dhs-probe ' : ''}${sameGroup ? 'dhs-group ' : ''}dhs-${row.status}`}>
              <td>{row.name}</td>
              <td>{row.departmentId}</td>
              <td>{row.salary}</td>
              <td>{STATUS_LABEL[row.status]}</td>
            </tr>
          })}
        </tbody>
      </table>
    </section>
    <section aria-label="Subquery maximum">
      <h4>Subquery MAX(e2.salary)</h4>
      <div className="dhs-max">
        {step.groupMax === null ? <span className="dhs-empty">no department scanned</span>
          : <span>running max <strong>{step.groupMax}</strong></span>}
      </div>
    </section>
    <section aria-label="Result rows">
      <h4>Result rows ({step.result.length} of {run.result.length})</h4>
      <div className="dhs-results">
        {step.result.length === 0 ? <span className="dhs-empty">none returned yet</span>
          : step.result.map(row => <span key={`${row.Department}-${row.Employee}`} className="dhs-result">
            {row.Department} · {row.Employee} · {row.Salary}
          </span>)}
      </div>
    </section>
    <style>{`
      .dhs-scene{display:flex;flex-direction:column;gap:12px}
      .dhs-scene h4{margin:0 0 6px;font-size:12px}
      .dhs-table{width:100%;border-collapse:collapse;font-size:12px}
      .dhs-table th,.dhs-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .dhs-group td{background:#f1f5f9;color:#0f172a;}
      .dhs-outer{outline:2px solid #0ea5e9}
      .dhs-probe td{background:#fde68a;color:#0f172a;}
      .dhs-kept td{background:#f0fdf4;font-weight:700;color:#0f172a;}
      .dhs-dropped td{color:var(--text-muted)}
      .dhs-max{font-size:13px}
      .dhs-results{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .dhs-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-size:12px;font-weight:700}
      .dhs-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
