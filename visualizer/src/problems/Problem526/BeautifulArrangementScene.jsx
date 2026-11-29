// Unique scene for Problem 526: positions 1..n, the arrangement placed so far,
// and the candidate values with their divisibility check.
export default function BeautifulArrangementScene({ run, step }) {
  const n = run.input
  const values = Array.from({ length: n }, (_, i) => i + 1)
  const placed = step.arrangement
  return <div className="ba-scene">
    <section aria-label="Positions">
      <h4>Positions (filled left to right)</h4>
      <div className="ba-row">
        {Array.from({ length: n }, (_, index) => {
          const position = index + 1
          const value = placed[index]
          const current = step.phase !== 'done' && step.pos === position
          return <div key={position} className={`ba-cell${value !== undefined ? ' ba-cell--filled' : ''}${current ? ' ba-cell--current' : ''}`}>
            <small>pos {position}</small>
            <strong>{value ?? '?'}</strong>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Values">
      <h4>Values (used values are struck)</h4>
      <div className="ba-row">
        {values.map(value => {
          const isUsed = step.used.includes(value)
          const isCandidate = step.candidate === value
          const cls = isCandidate ? (step.valid ? 'ba-value ba-value--ok' : 'ba-value ba-value--no') : isUsed ? 'ba-value ba-value--used' : 'ba-value'
          return <div key={value} className={cls}>
            <strong>{value}</strong>
            <span>{isUsed ? 'used' : isCandidate ? (step.valid ? 'allowed' : 'rejected') : 'free'}</span>
          </div>
        })}
      </div>
    </section>
    <p className="ba-summary" role="status">Complete arrangements so far: {step.count} of {run.result}{step.candidate != null ? ` · candidate ${step.candidate} at position ${step.pos}` : ''}</p>
    <style>{`
      .ba-scene{display:flex;flex-direction:column;gap:12px}
      .ba-scene h4{margin:0 0 6px;font-size:12px}
      .ba-row{display:flex;gap:6px;flex-wrap:wrap}
      .ba-cell,.ba-value{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px;border:2px solid var(--border);border-radius:6px;background:var(--surface2)}
      .ba-cell small,.ba-value span{font-size:10px;color:var(--text-muted)}
      .ba-cell strong,.ba-value strong{font-family:monospace;font-size:15px}
      .ba-cell--filled{background:#dbeafe;border-color:#0284c7;color:#0c4a6e}
      .ba-cell--current{outline:2px dashed #8b5cf6}
      .ba-value--used{opacity:.45;text-decoration:line-through}
      .ba-value--ok{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .ba-value--no{background:#fee2e2;border-color:#f87171;color:#0f172a;}
      .ba-summary{margin:0;font-size:13px;font-weight:600}
    `}</style>
  </div>
}
