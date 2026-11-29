// Unique scene for Problem 392: s with its matched prefix, t with the scanning position, and the match pointer.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SubsequenceScene({ run, step }) {
  const { s, t } = run.input
  const verdict = step.result === true ? 'Subsequence' : step.result === false ? 'Not a subsequence' : 'Checking'
  return <div className="ss-scene">
    <section aria-label="Pattern s">
      <h4>s (matched so far: {step.i} of {step.need})</h4>
      <div className="ss-row">
        {s.length === 0 ? <span className="ss-empty">empty: nothing to match</span>
          : [...s].map((ch, index) => <b key={`s${index}`} className={`ss-char${index < step.i ? ' ss-char--matched' : ''}${index === step.i && step.i < s.length ? ' ss-char--next' : ''}`}>{ch}</b>)}
      </div>
    </section>
    <section aria-label="Text t">
      <h4>t (scanning position {step.j >= 0 ? step.j : '-'})</h4>
      <div className="ss-row">
        {[...t].map((ch, index) => {
          const scanned = index <= step.j
          const current = index === step.j
          return <b key={`t${index}`} className={`ss-char${current ? ' ss-char--current' : ''}${current && step.matched === true ? ' ss-char--hit' : ''}${scanned && !current ? ' ss-char--scanned' : ''}`}>{ch}</b>
        })}
      </div>
    </section>
    <section aria-label="Verdict">
      <div className="ss-verdict">{verdict}</div>
      {step.matched === false && <p className="ss-note">The pointer stays put: only a matching character advances it.</p>}
      {step.matched === true && <p className="ss-note">Matched: the pointer moves to the next character of s.</p>}
    </section>
    <style>{`
      .ss-scene{display:flex;flex-direction:column;gap:12px}
      .ss-scene h4{margin:0 0 6px;font-size:12px}
      .ss-row{display:flex;gap:4px;flex-wrap:wrap;padding:6px;border-radius:4px;background:var(--surface2);min-height:34px}
      .ss-char{padding:6px 9px;border-radius:4px;border:1px solid var(--border);background:var(--surface);font-size:13px}
      .ss-char--matched{background:#dcfce7;border:1px solid #10b981;color:#047857}
      .ss-char--next{border:2px solid #0284c7;background:#dbeafe;color:#0f172a;}
      .ss-char--scanned{opacity:0.55}
      .ss-char--current{border:2px solid #f59e0b;background:#fef3c7;color:#0f172a;}
      .ss-char--hit{background:#86efac;color:#0f172a;}
      .ss-verdict{padding:8px;border-radius:4px;background:var(--surface);font-weight:700;font-size:13px}
      .ss-empty,.ss-note{font-size:12px;color:var(--text-muted);margin:0}
    `}</style>
  </div>
}
