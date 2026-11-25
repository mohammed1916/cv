import './CumulativeSalaryScene.css'

// Window view: the source rows with the current row marked, the rows inside the current three-month window
// and the stored results. Reads only the current frame (step) and the parsed run.
export default function CumulativeSalaryScene({ run, step }) {
  const rows = run?.input ?? []
  const results = step?.results ?? []
  const windowRows = step?.windowRows ?? []
  const current = step?.currentRow ?? null
  const statusClass = step?.phase === 'done' ? 'complete' : step?.phase === 'start' ? 'processing' : ''

  return (
    <div className="cumulative-salary-shell" style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 14, height: '100%', overflow: 'auto' }}>
      <div className={`cumulative-salary-status ${statusClass}`}>{step?.message ?? 'Press Play or Step to begin.'}</div>

      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Employee rows (source)</div>
        <div className="cumulative-salary-table-container">
          <div className="cumulative-salary-source-header"><div>Emp ID</div><div>Month</div><div>Salary</div></div>
          <div className="cumulative-salary-table-body">
            {rows.map((row, index) => (
              <div key={`src-${index}`} className={`cumulative-salary-source-row ${index === step?.rowIndex ? 'active' : ''}`}>
                <div>{row.id}</div><div>{row.month}</div><div>${row.salary}</div>
              </div>
            ))}
            {rows.length === 0 && <div className="cumulative-salary-empty">No employee rows.</div>}
          </div>
        </div>
      </div>

      {current && (
        <div className="cumulative-salary-current">
          <div className="cumulative-salary-current-title">Window for employee {current.id}, month {current.month}</div>
          <div className="cumulative-salary-window-items">
            {windowRows.map((row, index) => (
              <div key={`w-${index}`} className="cumulative-salary-window-item"><span>M{row.month}</span><strong>${row.salary}</strong></div>
            ))}
            {step.sum !== null && step.phase !== 'skip_latest' && (
              <>
                <span className="cumulative-salary-window-equals">=</span>
                <strong className="cumulative-salary-window-total">${step.sum}</strong>
              </>
            )}
            {step.excluded && <span style={{ fontSize: 12 }}>Excluded: latest month</span>}
          </div>
        </div>
      )}

      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Stored results ({results.length})</div>
        <div className="cumulative-salary-table-container">
          <div className="cumulative-salary-table-header">
            <div className="cumulative-salary-header-cell">Emp ID</div>
            <div className="cumulative-salary-header-cell">Month</div>
            <div className="cumulative-salary-header-cell">Cumulative</div>
          </div>
          <div className="cumulative-salary-table-body">
            {results.map(record => (
              <div key={`r-${record.id}-${record.month}`} className="cumulative-salary-row">
                <div className="cumulative-salary-cell employee-id">{record.id}</div>
                <div className="cumulative-salary-cell">{record.month}</div>
                <div className="cumulative-salary-cell cumulative">${record.salary}</div>
              </div>
            ))}
            {results.length === 0 && <div className="cumulative-salary-empty">No results yet.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
