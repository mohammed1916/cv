// Unique scene for Problem 214: the combined string with the i and k pointers,
// the growing failure table, and the final answer. Reads only the frame it receives.
export default function ShortestPalindromeScene({ run, step }) {
  const combined = step.combined
  return <div className="sp214-scene">
    <section aria-label="Combined string">
      <h4>Combined string: s + "#" + reverse(s)</h4>
      <div className="sp214-strip">
        {[...combined].map((ch, index) => {
          const classes = ['sp214-cell']
          if (index === step.sepIndex) classes.push('sp214-cell--sep')
          if (index === step.i) classes.push('sp214-cell--i')
          if (index === step.k && step.i !== index) classes.push('sp214-cell--k')
          if (step.prefixLen !== undefined && index < step.prefixLen) classes.push('sp214-cell--prefix')
          return <div key={index} className={classes.join(' ')}>
            <span>{ch}</span><small>{index}</small>
          </div>
        })}
      </div>
      <p className="sp214-key">Current scan i (blue outline), border length k (amber), separator (grey), palindromic prefix (green).</p>
    </section>
    <section aria-label="Failure table">
      <h4>Failure table fail[]</h4>
      <div className="sp214-strip">
        {step.fail.map((value, index) => <div key={index}
          className={`sp214-cell sp214-cell--fail${index === step.i ? ' sp214-cell--i' : ''}${index > step.i ? ' sp214-cell--pending' : ''}`}>
          <span>{value}</span><small>{index}</small>
        </div>)}
      </div>
    </section>
    <section aria-label="Values">
      <div className="sp214-stats">
        <span>s = <b>{run.input || '""'}</b></span>
        <span>k = <b>{step.k}</b></span>
        <span>i = <b>{step.i >= 0 ? step.i : '—'}</b></span>
      </div>
      {step.result !== undefined && <div className="sp214-answer">Answer: <b>{step.result || '""'}</b></div>}
    </section>
    <style>{`
      .sp214-scene{display:flex;flex-direction:column;gap:12px}
      .sp214-scene h4{margin:0 0 6px;font-size:12px}
      .sp214-strip{display:flex;flex-wrap:wrap;gap:4px}
      .sp214-cell{min-width:28px;padding:4px 6px;border:1px solid var(--border);border-radius:4px;text-align:center;font-size:13px}
      .sp214-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .sp214-cell--sep{background:#e5e7eb;color:#0f172a;}
      .sp214-cell--i{outline:2px solid #2563eb}
      .sp214-cell--k{background:#fde68a;color:#0f172a;}
      .sp214-cell--prefix{background:#bbf7d0;color:#0f172a;}
      .sp214-cell--fail{min-width:34px}
      .sp214-cell--pending{opacity:.4}
      .sp214-key{font-size:11px;color:var(--text-muted);margin:6px 0 0}
      .sp214-stats{display:flex;gap:14px;font-size:13px}
      .sp214-answer{margin-top:6px;padding:6px 8px;border-radius:4px;background:var(--surface);font-size:13px}
    `}</style>
  </div>
}
