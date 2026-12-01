// Unique scene for Problem 522: sorted entry cards, the current candidate, the entry that blocks it.
export default function LongestUncommonSubsequenceIIScene({ run, step }) {
  const list = step.ordered.length > 0 ? step.ordered : run.input
  return <div className="lus2-scene">
    <section aria-label="Entries, longest first">
      <h4>Entries (longest first)</h4>
      <div className="lus2-cards">
        {list.map((word, index) => {
          const isCandidate = index === step.candidate
          const isCompare = index === step.compareIndex
          const cls = [
            'lus2-card',
            isCandidate ? (step.phase === 'blocked' ? 'lus2-card--blocked' : step.phase === 'found' ? 'lus2-card--found' : 'lus2-card--candidate') : '',
            isCompare && !isCandidate ? (step.contained ? 'lus2-card--contains' : 'lus2-card--compare') : '',
          ].join(' ')
          const role = isCandidate ? 'candidate' : isCompare ? (step.contained ? 'contains candidate' : 'compared') : ''
          return <div key={index} className={cls}>
            <code>"{word}"</code>
            <small>{role || `index ${index}`}</small>
          </div>
        })}
      </div>
    </section>
    <p className="lus2-message" role="status">{step.message}</p>
    <div className="lus2-result">
      <span>Answer</span>
      <strong>{step.result === null ? '...' : step.result}</strong>
    </div>
    <style>{`
      .lus2-scene{display:flex;flex-direction:column;gap:12px}
      .lus2-scene h4{margin:0 0 6px;font-size:12px}
      .lus2-cards{display:flex;flex-wrap:wrap;gap:6px}
      .lus2-card{display:flex;flex-direction:column;align-items:center;padding:6px 10px;border:2px solid var(--border);border-radius:6px;font-size:12px;min-width:64px}
      .lus2-card code{font-weight:700}
      .lus2-card small{font-size:10px;margin-top:2px}
      .lus2-card--candidate{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .lus2-card--compare{background:var(--surface2);border-style:dashed}
      .lus2-card--contains{background:#fee2e2;border-color:#ef4444;color:#0f172a;}
      .lus2-card--blocked{background:#fee2e2;border-color:#ef4444;text-decoration:line-through;color:#0f172a;}
      .lus2-card--found{background:#d1fae5;border-color:#10b981;color:#0f172a;}
      .lus2-message{margin:0;font-size:12px}
      .lus2-result{display:flex;justify-content:space-between;align-items:center;padding:10px;border:2px solid #f59e0b;border-radius:6px;font-size:12px}
      .lus2-result strong{font-size:22px}
    `}</style>
  </div>
}
