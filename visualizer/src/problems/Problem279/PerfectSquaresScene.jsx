// Unique scene for Problem 279: the dp row, with the target i, the candidate square and its source cell.
// dp[i - sq²] is the source cell that feeds the candidate; improvements are labelled in text too.
// Visual limit: n is at most 100 on this page, so every dp cell is drawn.
export default function PerfectSquaresScene({ run, step }) {
  const n = run.input
  const squares = Array.from({ length: Math.floor(Math.sqrt(n)) }, (_, index) => index + 1)
  const source = step.sqVal !== null ? step.i - step.sqVal : null
  const shown = value => (value === Infinity ? '∞' : value)

  return <div className="ps2-scene">
    <section aria-label="Available squares">
      <h4>Perfect squares up to {n}</h4>
      <div className="ps2-squares">
        {squares.map(sq => <span key={sq} className={`ps2-square${step.sq === sq ? ' ps2-square--active' : ''}`}>{sq}² = {sq * sq}</span>)}
      </div>
    </section>
    <section aria-label="DP row">
      <h4>dp[0..{n}]</h4>
      <div className="ps2-row">
        {step.dp.map((value, index) => {
          const classes = ['ps2-cell']
          if (index === step.i) classes.push('ps2-cell--target')
          if (index === source) classes.push('ps2-cell--source')
          if (value === Infinity) classes.push('ps2-cell--unknown')
          if (step.phase === 'done' && index === n) classes.push('ps2-cell--final')
          return <div key={index} className={classes.join(' ')}>
            <strong>{shown(value)}</strong>
            <small>{index}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current update">
      <h4>Current step</h4>
      {step.candidate !== null && <p className="ps2-formula">
        dp[{step.i}] = min({shown(step.before)}, dp[{source}] + 1 = {shown(step.candidate)})
        {step.improved ? <b> improved to {shown(step.dp[step.i])}</b> : <span> no change</span>}
      </p>}
      {step.sqVal !== null && step.candidate === null && <p className="ps2-formula">Source cell dp[{source}] feeds the candidate for dp[{step.i}].</p>}
      {step.phase === 'done' && <p className="ps2-answer">Minimum {step.output} perfect square(s) sum to {n}.</p>}
    </section>
    <style>{`
      .ps2-scene{display:flex;flex-direction:column;gap:12px}
      .ps2-scene h4{margin:0 0 6px;font-size:12px}
      .ps2-squares{display:flex;gap:6px;flex-wrap:wrap}
      .ps2-square{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px;background:var(--surface)}
      .ps2-square--active{border:2px solid #06b6d4;background:#cffafe;font-weight:700;color:#0f172a;}
      .ps2-row{display:flex;gap:4px;flex-wrap:wrap}
      .ps2-cell{min-width:36px;padding:6px 4px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:12px;background:var(--surface)}
      .ps2-cell strong{display:block}
      .ps2-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .ps2-cell--unknown{opacity:.45}
      .ps2-cell--target{border:2px solid #0891b2;background:#cffafe;color:#0f172a;}
      .ps2-cell--source{border:2px dashed #f59e0b;background:#fef3c7;color:#0f172a;}
      .ps2-cell--final{border:2px solid #10b981;background:#d1fae5;color:#0f172a;}
      .ps2-formula,.ps2-answer{margin:0;font-size:12px}
      .ps2-answer{font-weight:700}
    `}</style>
  </div>
}
