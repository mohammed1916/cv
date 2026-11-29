// Unique scene for Problem 408: the word and the abbreviation are drawn as two rows,
// with skipped word letters shaded, so the two pointers and the skip spans are visible.
// It reads only the frame it is given, so seeking backward needs no history.
export default function AbbreviationMatchScene({ run, step }) {
  const word = run.input.word
  const abbr = run.input.abbr
  const skipped = new Set()
  step.skips.forEach(span => {
    for (let k = span.from; k < span.to; k++) skipped.add(k)
  })
  const verdictText = step.verdict === null ? 'in progress' : step.verdict ? 'valid' : 'invalid'

  return <div className="am-scene">
    <section aria-label="Word letters">
      <h4>Word · pointer i = {step.i}</h4>
      <div className="am-row">
        {[...word].map((ch, k) => {
          const cls = ['am-cell']
          if (skipped.has(k)) cls.push('am-cell--skipped')
          else if (k < step.i) cls.push('am-cell--matched')
          if (k === step.i) cls.push('am-cell--current')
          return <span key={k} className={cls.join(' ')}>{ch}</span>
        })}
        {step.i >= word.length && <span className="am-past">past end</span>}
      </div>
    </section>
    <section aria-label="Abbreviation characters">
      <h4>Abbreviation · pointer j = {step.j}</h4>
      <div className="am-row">
        {[...abbr].map((ch, k) => {
          const cls = ['am-cell', /[0-9]/.test(ch) ? 'am-cell--digit' : 'am-cell--letter']
          if (k < step.j) cls.push('am-cell--done')
          if (k === step.j) cls.push('am-cell--current')
          return <span key={k} className={cls.join(' ')}>{ch}</span>
        })}
      </div>
    </section>
    <section aria-label="Match summary">
      <div className="am-summary">
        <span><b>Matched</b> <code>{step.matched || '—'}</code></span>
        <span><b>Current skip</b> <code>{step.number ?? '—'}</code></span>
        <span className={`am-verdict am-verdict--${step.verdict === null ? 'progress' : step.verdict ? 'valid' : 'invalid'}`}>{verdictText}</span>
      </div>
    </section>
    <style>{`
      .am-scene{display:flex;flex-direction:column;gap:12px}
      .am-scene h4{margin:0 0 6px;font-size:12px}
      .am-row{display:flex;gap:4px;flex-wrap:wrap;align-items:center;min-height:36px}
      .am-cell{min-width:28px;padding:6px 4px;text-align:center;font-family:monospace;font-weight:700;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
      .am-cell--matched{background:#d1fae5;border-color:#10b981;color:#065f46}
      .am-cell--skipped{background:repeating-linear-gradient(45deg,#e5e7eb,#e5e7eb 4px,#f9fafb 4px,#f9fafb 8px);border-style:dashed;color:#6b7280}
      .am-cell--digit{color:#7c3aed}
      .am-cell--done{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .am-cell--current{border:2px solid #0284c7;background:#dbeafe;color:#0c4a6e;outline:2px solid #bae6fd}
      .am-past{font-size:12px;color:#991b1b;font-weight:600}
      .am-summary{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;align-items:center}
      .am-summary code{font-weight:700}
      .am-verdict{padding:4px 10px;border-radius:4px;font-weight:700}
      .am-verdict--valid{background:#d1fae5;color:#065f46}
      .am-verdict--invalid{background:#fee2e2;color:#991b1b}
      .am-verdict--progress{background:#fef3c7;color:#92400e}
    `}</style>
  </div>
}
