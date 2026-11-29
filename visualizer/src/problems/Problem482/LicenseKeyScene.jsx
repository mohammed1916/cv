// Unique scene for Problem 482: the original key, the cleaned characters, and the groups
// that are built from the right. It reads only the frame it is given.
export default function LicenseKeyScene({ run, step }) {
  const { s, k } = run.input
  const range = step.start != null && step.end != null && step.phase !== 'done' ? { from: step.start, to: step.end } : null
  return <div className="lk-scene">
    <section aria-label="Original key">
      <h4>Original key (group size k = {k})</h4>
      <div className="lk-row">
        {[...s].map((ch, index) => {
          const classes = ['lk-char']
          if (ch === '-') classes.push('lk-char--dash')
          if (index === step.i) classes.push('lk-char--current')
          return <span key={index} className={classes.join(' ')}>{ch === '-' ? '–' : ch}</span>
        })}
        {s.length === 0 && <span className="lk-empty">empty key</span>}
      </div>
    </section>
    <section aria-label="Cleaned characters">
      <h4>Cleaned ({step.cleaned.length} characters)</h4>
      <div className="lk-row">
        {step.cleaned.length === 0 ? <span className="lk-empty">none yet</span>
          : step.cleaned.map((ch, index) => {
            const classes = ['lk-tile']
            if (range && index >= range.from && index < range.to) classes.push('lk-tile--window')
            if (step.phase === 'keep' && index === step.cleaned.length - 1) classes.push('lk-tile--new')
            return <span key={index} className={classes.join(' ')}>{ch}</span>
          })}
      </div>
    </section>
    <section aria-label="Groups built from the right">
      <h4>Groups (built right to left)</h4>
      <div className="lk-row">
        {step.groups.length === 0 ? <span className="lk-empty">no groups yet</span>
          : step.groups.map((group, index) => <span key={`${index}-${group}`} className={`lk-group${index === 0 && step.phase === 'prepend' ? ' lk-group--new' : ''}`}>{group}</span>)}
      </div>
      {step.result !== null && <p className="lk-result">Result: <code>{step.result === '' ? '(empty)' : step.result}</code></p>}
    </section>
    <style>{`
      .lk-scene{display:flex;flex-direction:column;gap:12px}
      .lk-scene h4{margin:0 0 6px;font-size:12px}
      .lk-row{display:flex;flex-wrap:wrap;gap:4px;min-height:34px;padding:6px;border-radius:6px;background:var(--surface)}
      .lk-char{padding:4px 7px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700}
      .lk-char--dash{color:var(--text-muted);text-decoration:line-through}
      .lk-char--current{outline:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .lk-tile{padding:5px 8px;border:1px solid #0284c7;border-radius:4px;background:#dbeafe;color:#0c4a6e;font-family:monospace;font-weight:700}
      .lk-tile--window{background:#bfdbfe;border-width:2px;color:#0f172a;}
      .lk-tile--new{outline:2px solid #f59e0b}
      .lk-group{padding:5px 9px;border:1px solid #10b981;border-radius:4px;background:#ecfdf5;color:#047857;font-family:monospace;font-weight:700}
      .lk-group--new{border-width:2px;background:#bbf7d0;color:#0f172a;}
      .lk-empty{color:var(--text-muted);font-size:12px}
      .lk-result{margin:0;font-size:13px}
      .lk-result code{font-weight:700}
    `}</style>
  </div>
}
