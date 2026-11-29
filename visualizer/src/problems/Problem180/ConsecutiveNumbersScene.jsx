// Unique scene for Problem 180: the log rows in id order, the current run length against
// the threshold of three, and the values confirmed so far. Reads only the frame it is given.
export default function ConsecutiveNumbersScene({ step }) {
  const current = step.current
  return <div className="cn-scene">
    <section aria-label="Logs in id order">
      <h4>Logs in id order</h4>
      <div className="cn-strip">
        {step.ordered.map(row => {
          const cls = ['cn-cell', row.id === current ? 'cn-cell--current' : '',
            step.answers.includes(row.num) ? 'cn-cell--answer' : ''].join(' ')
          return <span key={row.id} className={cls}><small>id {row.id}</small><b>{row.num}</b></span>
        })}
      </div>
    </section>
    <section aria-label="Run length">
      <h4>Current run</h4>
      <div className="cn-run">
        {[1, 2, 3].map(slot => <span key={slot} className={`cn-slot${step.run >= slot ? ' cn-slot--on' : ''}`}>{slot}</span>)}
        <span className="cn-count">{step.run > 0 ? `${step.run} in a row` : 'no run yet'}{step.run >= 3 ? ' (qualifies)' : ' (need 3)'}</span>
      </div>
      <p className="cn-note">A run continues only when the next id is exactly one higher and holds the same num. Gaps in id break the run.</p>
    </section>
    <section aria-label="Answers so far">
      <h4>Answers so far</h4>
      <div className="cn-answers">
        {step.answers.length === 0 ? <span className="cn-empty">none yet</span>
          : step.answers.map(num => <span key={num} className="cn-answer">{num}</span>)}
      </div>
    </section>
    <style>{`
      .cn-scene{display:flex;flex-direction:column;gap:12px}
      .cn-scene h4{margin:0 0 6px;font-size:12px}
      .cn-strip,.cn-answers{display:flex;gap:6px;flex-wrap:wrap;padding:6px;border-radius:4px;background:var(--surface);min-height:34px}
      .cn-cell{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .cn-cell small{font-size:10px;color:var(--text-muted)}
      .cn-cell b{font-family:monospace;font-size:14px}
      .cn-cell--current{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .cn-cell--answer{border-color:#16a34a}
      .cn-run{display:flex;align-items:center;gap:6px;font-size:12px;flex-wrap:wrap}
      .cn-slot{width:28px;height:28px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:50%}
      .cn-slot--on{background:#4ade80;border-color:#15803d;color:#052e16;font-weight:700}
      .cn-count{margin-left:6px}
      .cn-answer{padding:4px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700;font-family:monospace}
      .cn-note,.cn-empty{font-size:12px;color:var(--text-muted);margin:6px 0 0}
    `}</style>
  </div>
}
