// Unique scene for Problem 440: the current decimal prefix, the per-depth ranges counted
// under it, and the rank budget that decides between skipping a subtree and descending.
export default function PrefixRankScene({ run, step }) {
  const { n, k } = run.input
  const finished = step.phase === 'complete'
  return <div className="pr-scene">
    <section aria-label="Current prefix">
      <h4>Current prefix</h4>
      <div className="pr-prefix">{finished ? <strong className="pr-answer">{step.cur}</strong> : <strong>{step.cur}</strong>}</div>
      <p className="pr-note">Need to pass {step.remaining} more value(s) of rank (k = {k}, n = {n}).</p>
    </section>
    <section aria-label="Values under this prefix">
      <h4>{step.steps === null ? 'Subtree count' : `Values under ${step.cur}: ${step.steps}`}</h4>
      {step.levels.length === 0 ? <p className="pr-note">{finished ? 'Search finished.' : 'Count appears when the walk checks a prefix.'}</p>
        : <table className="pr-table">
          <thead><tr><th>Depth</th><th>From</th><th>To</th><th>Count</th></tr></thead>
          <tbody>
            {step.levels.map((level, depth) => <tr key={depth}>
              <td>+{depth}</td><td>{level.first}</td><td>{level.last}</td><td>{level.count}</td>
            </tr>)}
          </tbody>
        </table>}
    </section>
    <section aria-label="Decision">
      <h4>Decision</h4>
      <p className="pr-note">{step.phase === 'skip' ? 'Subtree count fits in the budget: skip to the next sibling prefix.'
        : step.phase === 'descend' ? 'Subtree count is larger than the budget: the answer is inside, so go deeper.'
          : step.phase === 'complete' ? 'Budget spent: the current prefix is the answer.' : 'Compare the subtree count with the remaining budget.'}</p>
    </section>
    <style>{`
      .pr-scene{display:flex;flex-direction:column;gap:12px}
      .pr-scene h4{margin:0 0 6px;font-size:12px}
      .pr-prefix strong{display:inline-block;padding:6px 14px;border:2px solid #0284c7;border-radius:8px;font-size:18px;background:#e0f2fe;color:#0f172a;}
      .pr-answer{background:#bbf7d0!important;border-color:#15803d!important;color:#0f172a;}
      .pr-table{border-collapse:collapse;font-size:12px}
      .pr-table th,.pr-table td{border:1px solid var(--border);padding:2px 10px;text-align:right}
      .pr-note{font-size:12px;color:var(--text-muted);margin:4px 0}
    `}</style>
  </div>
}
