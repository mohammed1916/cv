// Unique scene for Problem 398: the array with each matching index, the running count k,
// the random draw randomInt(1, k) and the answer kept so far. Reads only the frame it is given.
export default function RandomPickScene({ run, step }) {
  const { nums, target } = run.input
  const selectedDraw = step.roll
  return <div className="rp-scene">
    <section aria-label="Array">
      <h4>nums (target {target})</h4>
      <div className="rp-cells">
        {nums.map((value, index) => {
          const isMatch = value === target
          const isCurrent = step.i === index
          const isKept = step.result === index
          const cls = ['rp-cell', isMatch ? 'rp-cell--match' : '', isCurrent ? 'rp-cell--current' : '', isKept ? 'rp-cell--kept' : ''].join(' ')
          return <div key={index} className={cls}>
            <strong>{value}</strong>
            <small>{index}</small>
            {isMatch && <em>{step.matches.includes(index) ? `#${step.matches.indexOf(index) + 1}` : 'match'}</em>}
          </div>
        })}
      </div>
    </section>
    <section aria-label="Counters">
      <div className="rp-stats">
        <span>count k = <b>{step.count}</b></span>
        <span>answer = <b>{step.result === -1 ? 'none' : step.result}</b></span>
        <span>{selectedDraw ? <>randomInt(1, {selectedDraw.high}) = <b>{selectedDraw.value}</b> (keep if 1)</> : 'no draw at this step'}</span>
      </div>
      <p className="rp-note">Every matching index is tried against a chance of 1/k when it is the k-th match, so the final answer is uniform over the matches.</p>
    </section>
    <style>{`
      .rp-scene{display:flex;flex-direction:column;gap:12px}
      .rp-scene h4{margin:0 0 6px;font-size:12px}
      .rp-cells{display:flex;flex-wrap:wrap;gap:6px}
      .rp-cell{min-width:52px;padding:6px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px}
      .rp-cell small{color:var(--text-muted)}
      .rp-cell em{font-style:normal;font-size:11px;color:#6d28d9}
      .rp-cell--match{background:#ede9fe;border-color:#8b5cf6;color:#0f172a;}
      .rp-cell--current{outline:2px solid #0ea5e9}
      .rp-cell--kept{background:#cffafe;border:2px solid #0891b2;color:#0f172a;}
      .rp-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:13px}
      .rp-note{margin:8px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
