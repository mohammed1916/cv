// Unique scene for Problem 220: the array, the index window and the value comparison in progress.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ContainsDuplicateIIIScene({ step }) {
  const { nums, k, t } = step
  const inWindow = new Set(step.window)
  const hasPair = step.phase === 'match'
  return <div className="cd3-scene">
    <p className="cd3-note">Index window of the last k = {k} positions; a pair must also differ by at most t = {t} in value.</p>
    <section aria-label="Array with index window">
      <h4>Array</h4>
      <div className="cd3-row">
        {nums.map((value, index) => {
          const cls = ['cd3-tile',
            inWindow.has(index) ? 'cd3-tile--window' : '',
            index === step.i ? 'cd3-tile--current' : '',
            index === step.j ? 'cd3-tile--compared' : '',
            index === step.removed ? 'cd3-tile--removed' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls}>
            <span className="cd3-index">{index}</span>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Value comparison">
      <h4>Comparison</h4>
      <p className="cd3-compare">
        {step.j != null && step.i != null && step.phase !== 'add'
          ? <>|nums[{step.i}] − nums[{step.j}]| = |{nums[step.i]} − {nums[step.j]}| = <b>{step.diff}</b> {step.diff <= t ? `≤ ${t}: qualifies` : `> ${t}: too far in value`}</>
          : step.i != null && step.i >= 0 && step.i < nums.length ? <>Current value nums[{step.i}] = {nums[step.i]}</> : <>No comparison yet</>}
      </p>
    </section>
    <p className="cd3-result" role="status">
      {hasPair ? `Result: true (indices ${step.j} and ${step.i})` : step.phase === 'done' ? 'Result: false' : 'Result: pending'}
    </p>
    <style>{`
      .cd3-scene{display:flex;flex-direction:column;gap:12px}
      .cd3-scene h4{margin:0 0 6px;font-size:12px}
      .cd3-note{margin:0;font-size:12px;color:var(--text-muted)}
      .cd3-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px}
      .cd3-tile{display:flex;flex-direction:column;align-items:center;min-width:40px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .cd3-index{font-size:10px;color:var(--text-muted)}
      .cd3-tile strong{font-family:monospace}
      .cd3-tile--window{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .cd3-tile--current{outline:2px solid #f59e0b;outline-offset:1px}
      .cd3-tile--compared{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .cd3-tile--removed{border-style:dashed;opacity:.6}
      .cd3-compare{margin:0;font-family:monospace;font-size:13px}
      .cd3-result{margin:0;font-weight:700;font-size:13px}
    `}</style>
  </div>
}
