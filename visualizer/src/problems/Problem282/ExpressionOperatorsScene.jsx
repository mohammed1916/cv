// Unique scene for Problem 282: the digit string with the current operand span,
// the expression built so far, the running value against the target, and the results.
// It reads only the frame it is given.
export default function ExpressionOperatorsScene({ run, step }) {
  const { num, target } = run.input
  const inSpan = index => step.pos !== null && step.end !== null && index >= step.pos && index <= step.end
  const consumed = index => step.pos !== null && index < step.pos
  const matches = step.phase === 'record'
  return <div className="eo-scene">
    <section aria-label="Digits">
      <h4>Digits (num = "{num}")</h4>
      <div className="eo-digits">
        {[...num].map((digit, index) => (
          <span key={index} className={`eo-digit${inSpan(index) ? ' eo-digit--span' : ''}${consumed(index) ? ' eo-digit--used' : ''}`}>{digit}</span>
        ))}
      </div>
      <p className="eo-caption">{step.token ? <>Operand <b>{step.token}</b> spans positions {step.pos}–{step.end}.</> : step.pos === num.length ? 'All digits are used.' : 'Choose the next operand.'}</p>
    </section>
    <section aria-label="Running expression">
      <h4>Expression and value</h4>
      <div className="eo-expr">
        <code>{step.expr || '(empty)'}</code>
        <span className="eo-value">value {step.value ?? '–'}</span>
        <span className="eo-target">target {target}</span>
        {step.op && <span className="eo-op">operator {step.op === '' ? 'none' : step.op}</span>}
      </div>
    </section>
    <section aria-label="Recorded expressions">
      <h4>Recorded ({step.found})</h4>
      <div className="eo-results">
        {step.results.length === 0 ? <span className="eo-empty">none yet</span>
          : step.results.map((text, index) => (
            <code key={text} className={matches && index === step.results.length - 1 ? 'eo-result eo-result--new' : 'eo-result'}>{text}</code>
          ))}
      </div>
    </section>
    <style>{`
      .eo-scene{display:flex;flex-direction:column;gap:12px}
      .eo-scene h4{margin:0 0 6px;font-size:12px}
      .eo-digits{display:flex;gap:4px;flex-wrap:wrap}
      .eo-digit{min-width:28px;text-align:center;padding:6px 8px;border:1px solid var(--border);border-radius:4px;font-weight:700}
      .eo-digit--span{background:#fbbf24;border-color:#d97706;color:#111827}
      .eo-digit--used{opacity:.5}
      .eo-caption{margin:6px 0 0;font-size:12px}
      .eo-expr{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:12px}
      .eo-expr code{padding:4px 8px;border-radius:4px;background:var(--surface);font-size:14px}
      .eo-value,.eo-target,.eo-op{padding:3px 8px;border-radius:999px;border:1px solid var(--border)}
      .eo-target{background:#dbeafe;color:#0f172a;}
      .eo-results{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .eo-result{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d}
      .eo-result--new{border:2px solid #22c55e}
      .eo-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
