// Unique scene for Problem 555: the words, the orientation being cut, and the candidate loop
// split into suffix, rest of the loop and prefix. Reads only the frame it is given.
export default function SplitStringsScene({ run, step }) {
  const words = run.input
  const chosen = step.i
  const t = step.t ?? ''
  const k = step.k
  const hasCandidate = k !== null && k !== undefined
  const suffix = hasCandidate ? t.slice(k) : ''
  const prefix = hasCandidate ? t.slice(0, k) : ''
  return <div className="ss-scene">
    <section aria-label="Input strings">
      <h4>Strings (loop order)</h4>
      <div className="ss-row">
        {words.map((word, index) => <span key={index} className={`ss-word${index === chosen ? ' ss-word--cut' : ''}`}>{word}</span>)}
      </div>
    </section>
    {t && <section aria-label="Cut candidate">
      <h4>Cut inside "{t}" {hasCandidate ? `after ${k} letter(s)` : ''}</h4>
      <div className="ss-candidate">
        {hasCandidate ? <>
          <span className="ss-part ss-part--suffix" aria-label="suffix">{suffix || '∅'}</span>
          <span className="ss-part ss-part--rest" aria-label="rest of loop">{step.rest || '∅'}</span>
          <span className="ss-part ss-part--prefix" aria-label="prefix">{prefix || '∅'}</span>
        </> : <span className="ss-empty">choose a cut to build a candidate</span>}
      </div>
      {step.cand !== null && step.cand !== undefined && <div className="ss-cand-line">candidate: <code>{step.cand}</code></div>}
    </section>}
    <section aria-label="Best string" className="ss-best">
      <h4>Best so far</h4>
      <code>{step.best || '—'}</code>
    </section>
    <style>{`
      .ss-scene{display:flex;flex-direction:column;gap:12px}
      .ss-scene h4{margin:0 0 6px;font-size:12px}
      .ss-row,.ss-candidate{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .ss-word{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-family:monospace}
      .ss-word--cut{border:2px solid #22c55e;background:#dcfce7;font-weight:700;color:#0f172a;}
      .ss-part{padding:6px 8px;border-radius:4px;font-family:monospace;font-weight:700}
      .ss-part--suffix{background:#dbeafe;color:#1e40af}
      .ss-part--rest{background:#fef3c7;color:#92400e}
      .ss-part--prefix{background:#dcfce7;color:#166534}
      .ss-cand-line{margin-top:6px;font-size:12px}
      .ss-empty{color:var(--text-muted);font-size:12px}
      .ss-best code{font-size:16px;font-weight:700}
    `}</style>
  </div>
}
