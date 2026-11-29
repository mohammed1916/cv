// Unique scene for Problem 53: the array with the running segment and the best segment marked,
// plus the running sum and the best sum. It reads only the frame it is given.
export default function MaxSubarrayScene({ run, step }) {
  const nums = run.input
  const [bestStart, bestEnd] = step.bestRange
  const inBest = index => index >= bestStart && index <= bestEnd
  const inCurrent = index => step.index >= 0 && index >= step.segmentStart && index <= step.index
  const decisionText = {
    restart: 'running sum was negative: restart here',
    extend: 'running sum is not negative: extend',
    improved: 'best improved',
    kept: 'best kept',
  }[step.decision] ?? null

  return <div className="ms-scene">
    <section aria-label="Array">
      <h4>Array (running segment and best segment)</h4>
      <div className="ms-row">
        {nums.map((value, index) => {
          const current = index === step.index
          return <div key={index}
            className={`ms-cell${value < 0 ? ' ms-cell--neg' : ''}${inCurrent(index) ? ' ms-cell--running' : ''}${inBest(index) ? ' ms-cell--best' : ''}${current ? ' ms-cell--current' : ''}`}>
            <span>{value}</span>
            <small>{index}</small>
          </div>
        })}
      </div>
      <p className="ms-legend">
        <span className="ms-key ms-key--running">running segment</span>
        <span className="ms-key ms-key--best">best segment</span>
        <span className="ms-key ms-key--current">current value</span>
      </p>
    </section>

    <section aria-label="Sums">
      <div className="ms-values">
        <span><small>current</small><strong>{step.current}</strong></span>
        <span><small>best</small><strong>{step.best}</strong></span>
        <span><small>best segment</small><strong>{step.phase === 'init' ? 'nums[0]' : `[${bestStart}..${bestEnd}]`}</strong></span>
      </div>
      {decisionText && <p className="ms-decision" role="status">{decisionText}</p>}
    </section>

    <style>{`
      .ms-scene{display:flex;flex-direction:column;gap:12px}
      .ms-scene h4{margin:0 0 6px;font-size:12px}
      .ms-row{display:flex;flex-wrap:wrap;gap:6px}
      .ms-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-weight:600}
      .ms-cell small{font-size:10px;color:var(--text-muted);font-weight:400}
      .ms-cell--neg{color:#b91c1c}
      .ms-cell--running{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .ms-cell--best{box-shadow:0 0 0 3px #22c55e inset;background:#dcfce7;color:#0f172a;}
      .ms-cell--current{transform:translateY(-4px);border:2px solid #f59e0b}
      .ms-legend{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 0;font-size:11px}
      .ms-key{padding:2px 6px;border-radius:4px;border:1px solid var(--border)}
      .ms-key--running{background:#e0f2fe;color:#0f172a;}
      .ms-key--best{background:#dcfce7;color:#0f172a;}
      .ms-key--current{border:2px solid #f59e0b}
      .ms-values{display:flex;gap:10px;flex-wrap:wrap}
      .ms-values span{display:flex;flex-direction:column;padding:6px 10px;border:1px solid var(--border);border-radius:6px;min-width:90px}
      .ms-values small{font-size:10px;color:var(--text-muted)}
      .ms-values strong{font-size:15px}
      .ms-decision{margin:8px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
