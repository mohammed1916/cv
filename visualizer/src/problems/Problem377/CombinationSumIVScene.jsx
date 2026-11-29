// Unique scene for Problem 377: the dp table of ordered-sum counts and the available numbers.
// It reads only the frame it is given, so seeking backward needs no history.
export default function CombinationSumIVScene({ run, step }) {
  const { nums } = run.input
  return <div className="cs4-scene">
    <section aria-label="Available numbers">
      <h4>Available numbers</h4>
      <div className="cs4-row">
        {nums.map(num => <span key={num} className={`cs4-num${step.num === num ? ' cs4-num--active' : ''}`}>{num}</span>)}
      </div>
    </section>
    <section aria-label="DP table">
      <h4>dp[sum] = ordered ways (current sum {step.i})</h4>
      <div className="cs4-table">
        {step.dp.map((count, sum) => {
          const current = sum === step.i
          const source = step.prev === sum
          return <div key={sum} className={`cs4-cell${current ? ' cs4-cell--current' : ''}${source ? ' cs4-cell--source' : ''}`}>
            <small>{sum}</small>
            <strong>{count}</strong>
          </div>
        })}
      </div>
      <p className="cs4-legend"><span className="cs4-swatch cs4-swatch--current" /> current sum i <span className="cs4-swatch cs4-swatch--source" /> source dp[i − num]</p>
    </section>
    <p className="cs4-answer">{step.phase === 'done' ? `Answer dp[${run.input.target}] = ${run.result}` : `Target ${run.input.target}`}</p>
    <style>{`
      .cs4-scene{display:flex;flex-direction:column;gap:12px}
      .cs4-scene h4{margin:0 0 6px;font-size:12px}
      .cs4-row,.cs4-table{display:flex;gap:6px;flex-wrap:wrap}
      .cs4-num{padding:6px 10px;border:1px solid #d97706;border-radius:4px;background:#fcd34d;color:#78350f;font-weight:600;font-size:12px}
      .cs4-num--active{background:#fbbf24;border:2px solid #f59e0b;color:#0f172a;}
      .cs4-cell{min-width:38px;padding:6px;border:1px solid var(--border);border-radius:4px;text-align:center;background:var(--surface2)}
      .cs4-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .cs4-cell strong{font-size:12px}
      .cs4-cell--current{background:#0ea5e9;color:#fff}
      .cs4-cell--source{background:#bfdbfe;color:#1e40af}
      .cs4-legend{font-size:11px;color:var(--text-muted);display:flex;gap:6px;align-items:center}
      .cs4-swatch{display:inline-block;width:12px;height:12px;border-radius:3px}
      .cs4-swatch--current{background:#0ea5e9}
      .cs4-swatch--source{background:#bfdbfe;color:#0f172a;}
      .cs4-answer{margin:0;font-weight:700;color:#15803d;font-size:13px}
    `}</style>
  </div>
}
