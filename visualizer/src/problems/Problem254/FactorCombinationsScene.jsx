// Unique scene for Problem 254: the remaining quotient, the divisor test for the current factor,
// the factors chosen so far, and the recorded combinations. It reads only the frame it is given.
export default function FactorCombinationsScene({ run, step }) {
  const n = run.input
  const remaining = step.remaining
  const testing = step.factor !== null && step.factor !== undefined
  const divides = testing && remaining % step.factor === 0
  const latest = step.phase === 'found'
  return <div className="fc-scene">
    <section aria-label="Remaining value">
      <h4>Remaining value</h4>
      <div className="fc-big">{remaining}</div>
      <p className="fc-note">Target n = {n}. Chosen so far: {step.path.length ? step.path.join(' × ') : 'nothing yet'}.</p>
    </section>
    <section aria-label="Divisor test">
      <h4>Divisor test</h4>
      {testing ? <div className="fc-test">
        <span className="fc-chip fc-chip--current">factor {step.factor}</span>
        <span>{step.factor} × {step.factor} ≤ {remaining}: {step.factor * step.factor <= remaining ? 'yes' : 'no'}</span>
        <span>{remaining} mod {step.factor} = {remaining % step.factor}</span>
        <span className={divides ? 'fc-verdict fc-verdict--yes' : 'fc-verdict fc-verdict--no'}>{divides ? 'divides' : 'does not divide'}</span>
      </div> : <span className="fc-empty">no candidate under test</span>}
    </section>
    <section aria-label="Recorded combinations">
      <h4>Combinations ({step.answer.length} of {run.result.length})</h4>
      <div className="fc-results">
        {step.answer.length === 0 ? <span className="fc-empty">none recorded yet</span>
          : step.answer.map((combo, index) => <span key={combo.join(',')}
              className={latest && index === step.answer.length - 1 ? 'fc-result fc-result--new' : 'fc-result'}>{combo.join(' × ')}</span>)}
      </div>
    </section>
    <style>{`
      .fc-scene{display:flex;flex-direction:column;gap:12px}
      .fc-scene h4{margin:0 0 6px;font-size:12px}
      .fc-big{font-size:28px;font-weight:700;font-family:var(--font-mono, monospace)}
      .fc-note,.fc-empty{color:var(--text-muted);font-size:12px;margin:4px 0 0}
      .fc-test{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px}
      .fc-chip{padding:4px 8px;border-radius:4px;border:1px solid #0ea5e9;background:#dbeafe;color:#1e40af;font-weight:700}
      .fc-verdict{padding:2px 8px;border-radius:4px;font-weight:700}
      .fc-verdict--yes{background:#dcfce7;color:#166534}
      .fc-verdict--no{background:#f3f4f6;color:#374151}
      .fc-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .fc-result{padding:6px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .fc-result--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
    `}</style>
  </div>
}
