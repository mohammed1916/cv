// Unique scene for Problem 172: numbers 1..n as a grid, with multiples of 5 and of the current divisor
// highlighted, plus the running count. Large n is capped in the grid and the rest is counted in text.
const GRID_LIMIT = 100

export default function FactorialTrailingZeroesScene({ run, step }) {
  const n = step.n
  const shown = Math.min(n, GRID_LIMIT)
  const numbers = Array.from({ length: shown }, (_, index) => index + 1)
  const hasDivisor = step.divisor <= n
  return <div className="ftz-scene">
    <section aria-label="Counting levels">
      <h4>Factors of five in {n}!</h4>
      <dl className="ftz-facts">
        <dt>divisor</dt><dd>{step.divisor}</dd>
        <dt>multiples up to {n}</dt><dd>{step.quotient ?? (hasDivisor ? Math.floor(n / step.divisor) : 0)}</dd>
        <dt>zeros so far</dt><dd>{step.zeros}</dd>
      </dl>
    </section>
    <section aria-label="Numbers from one to n">
      <h4>Numbers 1 to {n}{n > GRID_LIMIT ? ` (first ${GRID_LIMIT} shown)` : ''}</h4>
      <div className="ftz-grid">
        {numbers.map(value => {
          const level = value % step.divisor === 0 && hasDivisor
          const five = value % 5 === 0
          return <span key={value}
            className={`ftz-cell${level ? ' ftz-cell--level' : five ? ' ftz-cell--five' : ''}`}>{value}</span>
        })}
      </div>
      <p className="ftz-note">
        {step.phase === 'done' ? `Final count: ${run.result}.` : hasDivisor
          ? `Highlighted: multiples of ${step.divisor}${n > GRID_LIMIT ? ' within the shown range' : ''}. Light cells are other multiples of 5.`
          : 'No divisor left to test.'}
      </p>
    </section>
    <style>{`
      .ftz-scene{display:flex;flex-direction:column;gap:12px}
      .ftz-scene h4{margin:0 0 6px;font-size:12px}
      .ftz-facts{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12px}
      .ftz-facts dt{color:var(--text-muted)}
      .ftz-facts dd{margin:0;font-weight:700;font-variant-numeric:tabular-nums}
      .ftz-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px}
      .ftz-cell{padding:3px 0;text-align:center;font-size:11px;border-radius:3px;border:1px solid var(--border);font-variant-numeric:tabular-nums}
      .ftz-cell--five{background:#cffafe;border-color:#06b6d4;color:#0f172a;}
      .ftz-cell--level{background:#f59e0b;color:#111827;font-weight:700;border-color:#b45309}
      .ftz-note{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
