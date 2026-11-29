// Unique scene for Problem 185: each employee with its DENSE_RANK inside its department partition,
// the distinct salaries of that partition, and the rows kept so far. It reads only the frame it is given.
const STATUS_LABEL = {
  pending: 'not yet',
  checking: 'ranking',
  kept: 'rnk <= 3: kept',
  dropped: 'rnk > 3 (or no department)',
}

export default function DepartmentTopThreeSalariesScene({ run, step }) {
  const currentDepartment = step.current >= 0 ? run.input.employees[step.current].departmentId : null
  return <div className="dts-scene">
    <section aria-label="Employee partitions">
      <h4>Employee rows with DENSE_RANK</h4>
      <table className="dts-table">
        <thead><tr><th>name</th><th>dept</th><th>salary</th><th>rnk</th><th>state</th></tr></thead>
        <tbody>
          {step.rows.map((row, index) => <tr key={row.id}
            className={`${index === step.current ? 'dts-current ' : ''}${row.departmentId === currentDepartment ? 'dts-partition ' : ''}dts-${row.status}`}>
            <td>{row.name}</td>
            <td>{row.departmentId}</td>
            <td>{row.salary}</td>
            <td>{row.rank ?? '–'}</td>
            <td>{STATUS_LABEL[row.status]}</td>
          </tr>)}
        </tbody>
      </table>
    </section>
    <section aria-label="Distinct salaries in the partition">
      <h4>Distinct salaries in this department, high to low</h4>
      <div className="dts-chips">
        {step.partition.length === 0 ? <span className="dts-empty">no partition selected</span>
          : step.partition.map(salary => <span key={salary}
            className={`dts-chip${salary === run.input.employees[step.current]?.salary ? ' dts-chip--current' : ''}`}>{salary}</span>)}
      </div>
    </section>
    <section aria-label="Result rows">
      <h4>Result rows ({step.result.length} of {run.result.length})</h4>
      <div className="dts-results">
        {step.result.length === 0 ? <span className="dts-empty">none returned yet</span>
          : step.result.map(row => <span key={`${row.Department}-${row.Employee}`} className="dts-result">
            {row.Department} · {row.Employee} · {row.Salary}
          </span>)}
      </div>
    </section>
    <style>{`
      .dts-scene{display:flex;flex-direction:column;gap:12px}
      .dts-scene h4{margin:0 0 6px;font-size:12px}
      .dts-table{width:100%;border-collapse:collapse;font-size:12px}
      .dts-table th,.dts-table td{border:1px solid var(--border);padding:4px 6px;text-align:left}
      .dts-partition td{background:#f1f5f9;color:#0f172a;}
      .dts-current{outline:2px solid #0ea5e9}
      .dts-kept td{background:#f0fdf4;font-weight:700;color:#0f172a;}
      .dts-dropped td{color:var(--text-muted)}
      .dts-chips,.dts-results{display:flex;gap:6px;flex-wrap:wrap;min-height:28px}
      .dts-chip{padding:4px 8px;border-radius:4px;border:1px solid var(--border);font-size:12px}
      .dts-chip--current{border:2px solid #0ea5e9;background:#dbeafe;font-weight:700;color:#0f172a;}
      .dts-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-size:12px;font-weight:700}
      .dts-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
