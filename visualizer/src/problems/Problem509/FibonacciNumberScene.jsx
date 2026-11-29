// Unique scene for Problem 509: the table F[0..n] filling left to right.
// Each cell is labelled filled, current or pending in text as well as colour.
export default function FibonacciNumberScene({ run, step }) {
  const n = run.input
  const cells = Array.from({ length: n + 1 }, (_, index) => index)
  const computing = step.phase === 'compute'
  return <div className="fib-scene">
    <section aria-label="Dynamic programming table">
      <h4>Table F[0..{n}]</h4>
      <div className="fib-table">
        {cells.map(index => {
          const filled = index < step.dp.length
          const current = computing && index === step.i
          const state = current ? 'current' : filled ? 'filled' : 'pending'
          return <div key={index} className={`fib-cell fib-cell--${state}`}>
            <small>F({index})</small>
            <strong>{filled ? step.dp[index] : '?'}</strong>
            <em>{state}</em>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current recurrence">
      <h4>Recurrence</h4>
      <p className="fib-formula">{computing ? step.message : step.phase === 'done' ? `Result F(${n}) = ${step.result}` : 'F(n) = F(n-1) + F(n-2), with F(0)=0 and F(1)=1.'}</p>
    </section>
    <style>{`
      .fib-scene{display:flex;flex-direction:column;gap:12px}
      .fib-scene h4{margin:0 0 6px;font-size:12px}
      .fib-table{display:flex;gap:6px;flex-wrap:wrap}
      .fib-cell{min-width:58px;padding:6px;border:2px solid var(--border);border-radius:6px;text-align:center;font-size:12px;background:var(--surface2)}
      .fib-cell small,.fib-cell em{display:block;color:var(--text-muted);font-style:normal}
      .fib-cell strong{display:block;font-family:monospace;font-size:16px;color:var(--text)}
      .fib-cell--filled{border-color:#c084fc;background:#f3e8ff;color:#0f172a;}
      .fib-cell--current{border-color:#8b5cf6;background:#ddd6fe;transform:scale(1.08);color:#0f172a;}
      .fib-cell--pending{opacity:.6;border-style:dashed}
      .fib-formula{margin:0;font-family:monospace;font-size:12px;white-space:pre-wrap}
    `}</style>
  </div>
}
