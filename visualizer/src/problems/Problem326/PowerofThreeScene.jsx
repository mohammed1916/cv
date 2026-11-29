// Unique scene for Problem 326: the number written in base 3. Each division by 3 removes the
// last base-3 digit, so a power of three leaves a single leading 1 once every trailing 0 is gone.
export default function PowerofThreeScene({ run, step }) {
  const n = run.input
  const digits = n > 0 ? n.toString(3).split('') : []
  const removed = Math.min(step.divisions, digits.length)
  const kept = digits.length - removed
  const remaining = step.current > 0 ? step.current.toString(3) : null

  return <div className="pot-scene">
    {n <= 0
      ? <p className="pot-note">{n} is not positive, so the loop never starts. Answer: false.</p>
      : <>
        <section aria-label="Base-3 digits">
          <h4>{n} written in base 3</h4>
          <div className="pot-digits">
            {digits.map((digit, index) => {
              const isRemoved = index >= kept
              const isLast = index === kept - 1 && step.phase !== 'done'
              return <span key={index} className={`pot-digit${isRemoved ? ' pot-digit--removed' : ''}${isLast ? ' pot-digit--test' : ''}`}>{digit}</span>
            })}
          </div>
          <p className="pot-note">Each ÷ 3 drops the last digit. Divisions so far: <b>{step.divisions}</b>.</p>
        </section>
        <section aria-label="Value chain">
          <h4>Value chain</h4>
          <div className="pot-chain">
            {step.history.map((value, index) => <span key={index} className={`pot-value${index === step.history.length - 1 ? ' pot-value--current' : ''}`}>
              {value}{index < step.history.length - 1 && <i> ÷ 3 → </i>}
            </span>)}
          </div>
          <p className="pot-note">Current value <b>{step.current}</b>{remaining !== null ? ` (base 3: ${remaining})` : ''}{step.remainder !== null ? `, remainder ${step.remainder}` : ''}</p>
        </section>
      </>}
    <style>{`
      .pot-scene{display:flex;flex-direction:column;gap:12px}
      .pot-scene h4{margin:0 0 6px;font-size:12px}
      .pot-digits{display:flex;gap:4px;flex-wrap:wrap}
      .pot-digit{min-width:28px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;text-align:center;font-family:monospace;font-weight:700;background:var(--surface)}
      .pot-digit--removed{opacity:.35;text-decoration:line-through}
      .pot-digit--test{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .pot-chain{display:flex;flex-wrap:wrap;gap:2px;align-items:center;font-size:14px}
      .pot-value{padding:4px 8px;border-radius:4px;border:1px solid var(--border)}
      .pot-value--current{border:2px solid #d97706;font-weight:700}
      .pot-note{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
