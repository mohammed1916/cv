// Unique scene for Problem 265: the houses-by-colours cost grid with the running dp row,
// the cheapest and runner-up colours marked in both colour and text.
export default function Problem265Scene({ run, step }) {
  const colors = run.input[0]?.length ?? 0
  const label = (color) => {
    if (color === step.first) return 'cheapest'
    if (color === step.second) return 'runner-up'
    return null
  }
  return <div className="p265-scene">
    <section aria-label="House costs">
      <h4>House costs (rows = houses, columns = colours)</h4>
      {run.input.length === 0 ? <span className="p265-empty">No houses.</span> : <table className="p265-grid">
        <thead><tr><th>House</th>{Array.from({ length: colors }, (_, color) => <th key={color}>c{color}</th>)}</tr></thead>
        <tbody>{run.input.map((row, house) => <tr key={house} className={house === step.house ? 'p265-current' : ''}>
          <th>{house}</th>
          {row.map((cost, color) => <td key={color} className={step.house === house && step.first === color ? 'p265-first' : step.house === house && step.second === color ? 'p265-second' : ''}>{cost}</td>)}
        </tr>)}</tbody>
      </table>}
    </section>
    <section aria-label="Running dp row">
      <h4>dp (best cost ending in each colour)</h4>
      <div className="p265-row">{step.dp.length === 0 ? <span className="p265-empty">empty</span>
        : step.dp.map((value, color) => <span key={color} className={`p265-cell${label(color) ? ' p265-cell--marked' : ''}`}>c{color}: {value}{label(color) ? ` (${label(color)})` : ''}</span>)}</div>
    </section>
    {step.next && <section aria-label="Next row">
      <h4>Next dp row</h4>
      <div className="p265-row">{step.next.map((value, color) => <span key={color} className="p265-cell p265-cell--next">c{color}: {value}</span>)}</div>
    </section>}
    {step.result !== null && <strong className="p265-result">Minimum: {step.result}</strong>}
    <style>{`
      .p265-scene{display:flex;flex-direction:column;gap:12px}
      .p265-scene h4{margin:0 0 6px;font-size:12px}
      .p265-grid{border-collapse:collapse;font-size:12px}
      .p265-grid th,.p265-grid td{border:1px solid var(--border);padding:4px 8px;text-align:center}
      .p265-current th{background:#dbeafe;color:#0f172a;}
      .p265-first{background:#fbbf24;font-weight:700;color:#0f172a;}
      .p265-second{background:#fde68a;color:#0f172a;}
      .p265-row{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .p265-cell{padding:5px 8px;border:1px solid #0ea5e9;border-radius:4px;background:#f0f9ff;font-size:12px;color:#0f172a;}
      .p265-cell--marked{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .p265-cell--next{border-color:#22c55e;background:#f0fdf4;color:#0f172a;}
      .p265-result{font-size:14px}
      .p265-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
