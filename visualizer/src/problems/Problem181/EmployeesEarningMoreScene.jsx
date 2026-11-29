// Unique scene for Problem 181: the employee table with the current employee and its manager
// highlighted, the salary comparison in words, and the names reported so far. Reads only the frame it is given.
export default function EmployeesEarningMoreScene({ step }) {
  const current = step.current
  const managerId = step.manager?.id ?? null
  const employee = step.rows.find(row => row.id === current)
  return <div className="em-scene">
    <section aria-label="Employee table">
      <h4>Employee (id, name, salary, managerId)</h4>
      <table className="em-table">
        <thead><tr><th>id</th><th>name</th><th>salary</th><th>managerId</th></tr></thead>
        <tbody>
          {step.rows.map(row => <tr key={row.id}
            className={row.id === current ? 'em-row--current' : row.id === managerId ? 'em-row--manager' : ''}>
            <td>{row.id}</td><td>{row.name}</td><td>{row.salary}</td><td>{row.managerId ?? 'null'}</td>
          </tr>)}
        </tbody>
      </table>
    </section>
    <section aria-label="Salary comparison">
      <h4>Comparison</h4>
      {employee && step.manager && ['compare', 'match'].includes(step.phase)
        ? <p className="em-compare">{employee.name} {employee.salary} {employee.salary > step.manager.salary ? '>' : '≤'} {step.manager.name} {step.manager.salary}: <b>{employee.salary > step.manager.salary ? 'reported' : 'not reported'}</b></p>
        : <p className="em-empty">{employee && employee.managerId === null ? `${employee.name} has no manager (null), so no comparison is made.` : step.manager ? `Looking up manager ${step.manager.name}.` : 'No comparison in this step.'}</p>}
    </section>
    <section aria-label="Reported names">
      <h4>Reported names</h4>
      <div className="em-output">
        {step.output.length === 0 ? <span className="em-empty">none yet</span>
          : step.output.map((name, index) => <span key={`${index}-${name}`} className="em-out">{name}</span>)}
      </div>
    </section>
    <style>{`
      .em-scene{display:flex;flex-direction:column;gap:12px}
      .em-scene h4{margin:0 0 6px;font-size:12px}
      .em-table{border-collapse:collapse;font-size:12px}
      .em-table th,.em-table td{border:1px solid var(--border);padding:4px 10px;text-align:left}
      .em-row--current td{background:#fbbf24;color:#0f172a;}
      .em-row--manager td{background:#e0e7ff;color:#0f172a;}
      .em-compare{font-size:13px;margin:0}
      .em-output{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .em-out{padding:4px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:12px}
      .em-empty{color:var(--text-muted);font-size:12px;margin:0}
    `}</style>
  </div>
}
