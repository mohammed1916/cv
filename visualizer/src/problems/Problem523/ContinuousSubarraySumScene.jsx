// Unique scene for Problem 523: array cells with prefix remainders, the first-seen table, and the found window.
export default function ContinuousSubarraySumScene({ run, step }) {
  const { nums, k } = run.input
  const span = step.phase === 'found' ? { from: step.first + 1, to: step.i } : null
  const keyText = value => (value === null || value === undefined ? '-' : String(value))
  return <div className="css-scene">
    <section aria-label="Array with prefix remainders">
      <h4>Array (k = {k}) and running remainder</h4>
      <div className="css-cells">
        {nums.map((value, index) => {
          const inWindow = span && index >= span.from && index <= span.to
          const current = index === step.i
          const done = index < step.i
          const cls = ['css-cell', current ? 'css-cell--current' : '', done ? 'css-cell--done' : '', inWindow ? 'css-cell--window' : ''].join(' ')
          return <div key={index} className={cls}>
            <small>i={index}</small>
            <strong>{value}</strong>
            <span>{done || current ? `sum ${prefixAt(nums, index)}` : ''}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="First index seen for each remainder">
      <h4>First index for each remainder</h4>
      <table className="css-table">
        <thead><tr><th>remainder</th><th>first index</th></tr></thead>
        <tbody>
          {step.seen.map(([key, index]) => <tr key={String(key)} className={String(key) === keyText(step.key) ? 'css-row--active' : ''}>
            <td>{key}</td><td>{index}</td>
          </tr>)}
        </tbody>
      </table>
    </section>
    <p className="css-current" role="status">
      {step.key === null ? 'Running total: ' + step.total : `Total ${step.total}, key ${step.key}`}
      {step.length !== null && step.length !== undefined ? `, gap ${step.length}` : ''}
    </p>
    <style>{`
      .css-scene{display:flex;flex-direction:column;gap:12px}
      .css-scene h4{margin:0 0 6px;font-size:12px}
      .css-cells{display:flex;gap:6px;flex-wrap:wrap}
      .css-cell{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px;border:2px solid var(--border);border-radius:6px;font-size:12px}
      .css-cell strong{font-family:monospace;font-size:15px}
      .css-cell span{font-size:10px;color:var(--text-muted)}
      .css-cell--done{background:var(--surface2)}
      .css-cell--current{background:#dbeafe;border-color:#0284c7;color:#0f172a;}
      .css-cell--window{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .css-table{border-collapse:collapse;font-size:12px}
      .css-table th,.css-table td{border:1px solid var(--border);padding:4px 10px;text-align:center}
      .css-row--active td{background:#dbeafe;font-weight:700;color:#0f172a;}
      .css-current{margin:0;font-size:12px;font-weight:600}
    `}</style>
  </div>
}

function prefixAt(nums, index) {
  let total = 0
  for (let i = 0; i <= index; i++) total += nums[i]
  return total
}
