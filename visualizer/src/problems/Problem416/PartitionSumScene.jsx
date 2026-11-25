// Unique scene for Problem 416: the numbers, the reachable-sum strip from 0 to the target, and the result.
// It reads only the frame it is given, so seeking backward needs no history.
export default function PartitionSumScene({ run, step }) {
  const nums = run.input
  const target = step.target
  const fresh = new Set(step.newSums ?? [])
  const result = step.result
  return <div className="ps-scene">
    <section aria-label="Numbers">
      <h4>nums{target != null ? ` (target = ${target})` : ''}</h4>
      <div className="ps-row">
        {nums.map((value, index) => (
          <div key={index} className={`ps-num${index === step.index ? ' ps-num--current' : ''}`}>{value}</div>
        ))}
      </div>
    </section>
    {target != null && <section aria-label="Reachable sums">
      <h4>Reachable sums 0 to {target}</h4>
      <div className="ps-strip">
        {step.reachable.map((ok, sum) => {
          const classes = ['ps-sum']
          if (ok) classes.push('ps-sum--in')
          if (fresh.has(sum)) classes.push('ps-sum--new')
          if (sum === target) classes.push('ps-sum--target')
          return <span key={sum} className={classes.join(' ')} title={`sum ${sum}`}>{sum}</span>
        })}
      </div>
      <p className="ps-legend">Blue = reachable, green = newly reachable in this step, outlined = target. Sums are labelled so the table reads without colour.</p>
    </section>}
    {result != null && <div className={`ps-result ${result ? 'ps-result--yes' : 'ps-result--no'}`}>
      {result ? 'Equal halves exist: true' : 'No equal halves: false'}
    </div>}
    <p className="ps-status">{step.message}</p>
    <style>{`
      .ps-scene{display:flex;flex-direction:column;gap:12px}
      .ps-scene h4{margin:0 0 6px;font-size:12px}
      .ps-row{display:flex;gap:6px;flex-wrap:wrap}
      .ps-num{min-width:40px;padding:8px 10px;border:2px solid var(--border);border-radius:6px;text-align:center;font-weight:700;background:var(--surface2)}
      .ps-num--current{border-color:#8b5cf6;background:#ede9fe;color:#5b21b6}
      .ps-strip{display:flex;flex-wrap:wrap;gap:4px}
      .ps-sum{min-width:26px;padding:3px 4px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:11px;font-family:monospace;color:var(--text-muted);background:var(--surface)}
      .ps-sum--in{border-color:#0284c7;background:#dbeafe;color:#0c4a6e;font-weight:700}
      .ps-sum--new{border-color:#16a34a;background:#86efac;color:#14532d}
      .ps-sum--target{outline:2px solid #be185d;outline-offset:1px}
      .ps-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .ps-result{padding:10px 12px;border-radius:6px;font-weight:700;text-align:center}
      .ps-result--yes{border:2px solid #10b981;background:#f0fdf4;color:#065f46}
      .ps-result--no{border:2px solid #f59e0b;background:#fef3c7;color:#92400e}
      .ps-status{margin:0;padding:8px 10px;border-radius:6px;background:var(--surface2);font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
