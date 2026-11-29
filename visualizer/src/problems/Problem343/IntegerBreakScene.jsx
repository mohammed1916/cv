// Unique scene for Problem 343: the dp table as a row of cells, the current outer index i,
// the split j / i - j under test, and the factors that produce the candidate product.
export default function IntegerBreakScene({ run, step }) {
  const n = run.input
  const cells = Array.from({ length: n + 1 }, (_, index) => index)
  return <div className="ib-scene">
    <h3 className="ib-message">{step.message}</h3>
    <div className="ib-table" role="list" aria-label="dp table">
      {cells.map(index => {
        const value = step.dp[index]
        const isI = step.i === index
        const isSplit = step.j !== null && (index === step.j || index === step.i - step.j)
        const filled = index >= 1 && value > 0
        const cls = ['ib-cell', isI ? 'ib-cell--i' : '', isSplit ? 'ib-cell--split' : '', filled ? 'ib-cell--filled' : ''].join(' ')
        return <div key={index} role="listitem" className={cls}>
          <span className="ib-index">{index}</span>
          <strong>{value}</strong>
        </div>
      })}
    </div>
    <div className="ib-facts">
      {step.j !== null && step.j !== undefined && <span>split {step.i} = {step.j} + {step.i - step.j}</span>}
      {step.factorA !== null && <span>factors {step.factorA} × {step.factorB} = <strong>{step.candidate}</strong></span>}
      <span>dp[{n}] so far: <strong>{step.dp[n]}</strong></span>
    </div>
    <style>{`
      .ib-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .ib-message{margin:0;font-size:14px}
      .ib-table{display:flex;flex-wrap:wrap;gap:4px}
      .ib-cell{min-width:44px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface2);text-align:center;font-family:monospace;font-size:13px;display:flex;flex-direction:column;gap:2px}
      .ib-cell--filled{border-color:#14b8a6}
      .ib-cell--split{background:#fef3c7;border-color:#d97706;color:#0f172a;}
      .ib-cell--i{outline:2px solid #0ea5e9}
      .ib-index{font-size:10px;color:var(--text-muted)}
      .ib-facts{display:flex;gap:16px;flex-wrap:wrap;font-size:13px}
    `}</style>
  </div>
}
