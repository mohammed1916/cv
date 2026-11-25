// Unique scene for Problem 585: the Insurance table with two GROUP BY count panels
// and the running SUM. Every value comes from the frame, so seeking backward is safe.
const LABELS = { pending: 'Not read yet', current: 'Testing', include: 'Include', exclude: 'Exclude' }

export default function InvestmentsScene({ run, step }) {
  const rows = run.input
  const tivEntries = Object.entries(step.tivCounts)
  const locEntries = Object.entries(step.locCounts)
  return <div className="inv-scene">
    <div className="inv-groups">
      <section aria-label="Count per tiv_2015">
        <h4>tiv_2015 counts (shared when above 1)</h4>
        <div className="inv-chips">
          {tivEntries.length === 0 ? <span className="inv-empty">not grouped yet</span>
            : tivEntries.map(([value, count]) => <span key={value} className={`inv-chip${count > 1 ? ' inv-chip--shared' : ''}`}>{value}: {count}</span>)}
        </div>
      </section>
      <section aria-label="Count per location">
        <h4>(lat, lon) counts (unique when exactly 1)</h4>
        <div className="inv-chips">
          {locEntries.length === 0 ? <span className="inv-empty">not grouped yet</span>
            : locEntries.map(([key, count]) => <span key={key} className={`inv-chip${count === 1 ? ' inv-chip--unique' : ''}`}>({key}): {count}</span>)}
        </div>
      </section>
    </div>
    <div className="inv-table-wrap">
      <table className="inv-table" aria-label="Insurance rows">
        <thead><tr><th>PID</th><th>tiv_2015</th><th>tiv_2016</th><th>Lat</th><th>Lon</th><th>Status</th></tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={6} className="inv-empty">Empty table: SUM is 0</td></tr>}
          {rows.map((row, index) => {
            const status = step.statuses[index]
            return <tr key={row.pid} className={`inv-row inv-row--${status}`}>
              <td>{row.pid}</td>
              <td>{row.tiv_2015}</td>
              <td>{row.tiv_2016}</td>
              <td>{row.lat}</td>
              <td>{row.lon}</td>
              <td><span className="inv-status">{LABELS[status]}</span></td>
            </tr>
          })}
        </tbody>
      </table>
    </div>
    <div className="inv-total" role="status">SUM(tiv_2016) so far: <strong>{step.total}</strong></div>
    <style>{`
      .inv-scene{display:flex;flex-direction:column;gap:10px;font-size:13px}
      .inv-scene h4{margin:0 0 6px;font-size:12px}
      .inv-groups{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
      .inv-chips{display:flex;flex-wrap:wrap;gap:6px;min-height:26px}
      .inv-chip{padding:3px 8px;border:1px solid var(--border);border-radius:4px;background:#f3f4f6;color:#111827;font-size:12px}
      .inv-chip--shared{border-color:#2563eb;background:#dbeafe;color:#1e40af;font-weight:700}
      .inv-chip--unique{border-color:#15803d;background:#dcfce7;color:#166534;font-weight:700}
      .inv-table-wrap{overflow-x:auto}
      .inv-table{width:100%;border-collapse:collapse}
      .inv-table th,.inv-table td{padding:5px 7px;border-bottom:1px solid var(--border);text-align:left}
      .inv-row--current{background:rgba(34,197,94,.18);font-weight:600}
      .inv-row--include .inv-status{color:#1d4ed8;font-weight:700}
      .inv-row--exclude{opacity:.7}
      .inv-total{padding:8px;border-radius:6px;background:var(--surface);font-size:14px}
      .inv-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
