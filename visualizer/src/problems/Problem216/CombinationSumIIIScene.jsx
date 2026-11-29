// Unique scene for Problem 216: the digit keypad 1-9 (used, next-start, pruned),
// the current path with its remaining sum, and the recorded combinations.
// Reads only the frame it receives.
export default function CombinationSumIIIScene({ run, step }) {
  const digits = Array.from({ length: 9 }, (_, index) => index + 1)
  const onPath = new Set(step.path)
  return <div className="cs3-scene">
    <section aria-label="Digits 1 to 9">
      <h4>Digits 1–9 (each used at most once)</h4>
      <div className="cs3-digits">
        {digits.map(digit => {
          const classes = ['cs3-digit']
          if (onPath.has(digit)) classes.push('cs3-digit--used')
          if (step.digit === digit) classes.push('cs3-digit--current')
          if (step.start !== null && digit < step.start) classes.push('cs3-digit--skipped')
          return <span key={digit} className={classes.join(' ')}>{digit}</span>
        })}
      </div>
      <p className="cs3-key">Blue: on the path. Amber: digit being appended or removed. Faded: below the start digit, so not allowed here.</p>
    </section>
    <section aria-label="Current path">
      <h4>Current path</h4>
      <div className="cs3-path">
        {step.path.length === 0 ? <span className="cs3-empty">empty</span>
          : step.path.map((digit, index) => <span key={`${index}-${digit}`} className="cs3-chip">{digit}</span>)}
      </div>
      <div className="cs3-stats">
        <span>Digits chosen: <b>{step.path.length}</b> of k = {run.input.k}</span>
        <span>Remaining sum: <b>{step.remaining ?? run.input.n}</b> (target {run.input.n})</span>
      </div>
    </section>
    <section aria-label="Recorded combinations">
      <h4>Recorded ({step.result.length} of {run.result.length})</h4>
      <div className="cs3-results">
        {step.result.length === 0 ? <span className="cs3-empty">none yet</span>
          : step.result.map((combo, index) => <span key={combo.join('-')}
            className={`cs3-result${step.phase === 'record' && index === step.result.length - 1 ? ' cs3-result--new' : ''}`}>[{combo.join(', ')}]</span>)}
      </div>
    </section>
    <style>{`
      .cs3-scene{display:flex;flex-direction:column;gap:12px}
      .cs3-scene h4{margin:0 0 6px;font-size:12px}
      .cs3-digits{display:flex;gap:6px;flex-wrap:wrap}
      .cs3-digit{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;font-weight:700}
      .cs3-digit--used{border-color:#2563eb;background:#dbeafe;color:#1e3a8a}
      .cs3-digit--current{background:#fbbf24;color:#111827}
      .cs3-digit--skipped{opacity:.35}
      .cs3-key{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .cs3-path,.cs3-results{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .cs3-chip{padding:5px 10px;border:1px solid #2563eb;border-radius:4px;background:#dbeafe;color:#1e3a8a;font-weight:700}
      .cs3-result{padding:5px 9px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-size:13px}
      .cs3-result--new{border:2px solid #22c55e;background:#bbf7d0;color:#0f172a;}
      .cs3-empty{color:var(--text-muted);font-size:12px}
      .cs3-stats{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin-top:6px}
    `}</style>
  </div>
}
