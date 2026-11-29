// Unique scene for Problem 233: the decimal digits of n split around the current
// place into high, current and low parts, with the per-place contributions and total.
export default function NumberOfDigitOneScene({ run, step }) {
  const digits = String(run.input).split('')
  const placeIndex = step.p ? digits.length - String(step.p).length : -1
  const hasSplit = step.high !== null && step.cur !== null && step.low !== null
  return <div className="d1-scene">
    <section aria-label="Digits of n">
      <h4>n = {run.input}</h4>
      <div className="d1-digits">
        {digits.map((digit, index) => {
          const isCur = hasSplit && index === placeIndex
          const isHigh = hasSplit && index < placeIndex
          const isLow = hasSplit && index > placeIndex
          const cls = ['d1-digit', isHigh && 'd1-digit--high', isCur && 'd1-digit--cur', isLow && 'd1-digit--low'].filter(Boolean).join(' ')
          return <div key={index} className={cls}><span>{digit}</span><small>{String(10 ** (digits.length - 1 - index))}s place</small></div>
        })}
      </div>
      <div className="d1-legend">
        <span className="d1-key d1-key--high">high</span>
        <span className="d1-key d1-key--cur">current</span>
        <span className="d1-key d1-key--low">low</span>
      </div>
    </section>
    <section aria-label="Current place">
      <h4>Current place p = {step.p}</h4>
      <div className="d1-metrics">
        <span>high <strong>{step.high ?? '—'}</strong></span>
        <span>current <strong>{step.cur ?? '—'}</strong></span>
        <span>low <strong>{step.low ?? '—'}</strong></span>
      </div>
      {step.contribution !== null && <p className="d1-contrib">Contribution at this place: {step.contribution}</p>}
    </section>
    <section aria-label="Contributions so far">
      <h4>Running total: {step.total}</h4>
      <div className="d1-list">
        {step.contributions.length === 0 ? <span className="d1-empty">no places counted yet</span>
          : step.contributions.map(entry => <span key={entry.p} className="d1-chip">place {entry.p}: +{entry.contribution}</span>)}
      </div>
    </section>
    <style>{`
      .d1-scene{display:flex;flex-direction:column;gap:12px}
      .d1-scene h4{margin:0 0 6px;font-size:12px}
      .d1-digits{display:flex;gap:6px;flex-wrap:wrap}
      .d1-digit{min-width:48px;padding:6px;border:1px solid var(--border,#cbd5e1);border-radius:6px;text-align:center;background:var(--surface,#fff)}
      .d1-digit span{display:block;font-size:20px;font-weight:700}
      .d1-digit small{display:block;font-size:10px;color:var(--text-muted,#64748b)}
      .d1-digit--high{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .d1-digit--cur{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .d1-digit--low{background:#f3e8ff;border-color:#a855f7;color:#0f172a;}
      .d1-legend{display:flex;gap:8px;margin-top:6px;font-size:11px}
      .d1-key{padding:2px 6px;border-radius:4px}
      .d1-key--high{background:#e0f2fe;color:#0f172a;}
      .d1-key--cur{background:#fbbf24;color:#0f172a;}
      .d1-key--low{background:#f3e8ff;color:#0f172a;}
      .d1-metrics{display:flex;gap:14px;font-size:12px}
      .d1-metrics strong{font-size:14px}
      .d1-contrib{margin:6px 0 0;font-size:12px;font-weight:700;color:#15803d}
      .d1-list{display:flex;flex-wrap:wrap;gap:6px}
      .d1-chip{padding:2px 8px;border-radius:4px;background:#f3f4f6;font-size:12px;color:#0f172a;}
      .d1-empty{font-size:12px;color:var(--text-muted,#64748b)}
    `}</style>
  </div>
}
