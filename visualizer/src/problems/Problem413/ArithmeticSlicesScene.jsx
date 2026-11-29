// Unique scene for Problem 413: the value row with the current triple, the dp row and the running total.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ArithmeticSlicesScene({ run, step }) {
  const nums = run.input
  const current = step.i
  const triple = current != null ? [current - 2, current - 1, current] : []
  return <div className="as-scene">
    <section aria-label="Values">
      <h4>Values (current triple outlined)</h4>
      <div className="as-row">
        {nums.map((value, index) => {
          const classes = ['as-cell']
          if (triple.includes(index)) classes.push('as-cell--triple')
          if (index === current) classes.push('as-cell--current')
          return <div key={index} className={classes.join(' ')}>
            <small>i={index}</small>
            <strong>{value}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="DP row">
      <h4>dp[i]: slices ending at i</h4>
      <div className="as-row">
        {step.dp.map((value, index) => {
          const classes = ['as-dp']
          if (index === current) classes.push('as-dp--current')
          if (index === current && step.phase === 'extend') classes.push('as-dp--changed')
          return <div key={index} className={classes.join(' ')}>{value}</div>
        })}
      </div>
    </section>
    {current != null && step.diffs && <p className={`as-verdict ${step.isArith ? 'as-verdict--yes' : 'as-verdict--no'}`}>
      Step {step.diffs.prev} {step.isArith ? '=' : '≠'} step {step.diffs.next}: {step.isArith ? 'arithmetic' : 'not arithmetic'}
    </p>}
    <div className="as-total"><span>Total slices</span><strong>{step.total}</strong></div>
    <style>{`
      .as-scene{display:flex;flex-direction:column;gap:12px}
      .as-scene h4{margin:0 0 6px;font-size:12px}
      .as-row{display:flex;gap:6px;flex-wrap:wrap}
      .as-cell{display:flex;flex-direction:column;align-items:center;min-width:48px;padding:6px 8px;border:2px solid var(--border);border-radius:6px;background:var(--surface2)}
      .as-cell small{font-size:10px;color:var(--text-muted)}
      .as-cell strong{font-size:14px}
      .as-cell--triple{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .as-cell--current{border-color:#6366f1;background:#c7d2fe;color:#0f172a;}
      .as-dp{min-width:40px;padding:6px;border:2px solid var(--border);border-radius:4px;text-align:center;font-weight:700;background:var(--surface2)}
      .as-dp--current{border-color:#f59e0b}
      .as-dp--changed{background:#86efac;color:#0f172a;}
      .as-verdict{margin:0;padding:6px 10px;border-radius:4px;font-size:12px;font-weight:600}
      .as-verdict--yes{background:#f0fdf4;color:#065f46;border:1px solid #10b981}
      .as-verdict--no{background:var(--surface2);color:var(--text-muted);border:1px solid var(--border)}
      .as-total{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:2px solid #0284c7;border-radius:6px;background:#dbeafe;color:#0c4a6e}
      .as-total strong{font-size:22px;font-family:monospace}
    `}</style>
  </div>
}
