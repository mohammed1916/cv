// Unique scene for Problem 524: letters of s with matched positions, plus the sorted candidate list.
export default function LongestWordDictionaryScene({ run, step }) {
  const { s } = run.input
  const current = step.word ?? ''
  const progress = step.phase === 'match' || step.phase === 'found' ? step.matched : 0
  const pointer = step.sIndex
  const seenUpTo = progress > 0 ? pointer : -1
  return <div className="lw-scene">
    <section aria-label="The string s">
      <h4>s</h4>
      <div className="lw-letters">
        {[...s].map((ch, index) => {
          const cls = ['lw-letter', index === pointer ? 'lw-letter--pointer' : '', index <= seenUpTo ? 'lw-letter--seen' : ''].join(' ')
          return <span key={index} className={cls}><small>{index}</small>{ch}</span>
        })}
      </div>
    </section>
    <section aria-label="Candidate word progress">
      <h4>Candidate {current ? `"${current}"` : ''}</h4>
      <div className="lw-letters">
        {[...current].map((ch, index) => <span key={index} className={`lw-letter${index < progress ? ' lw-letter--matched' : ''}`}>{ch}</span>)}
        {current === '' && <span className="lw-empty">{step.result === '' ? 'no word matched' : 'none yet'}</span>}
      </div>
    </section>
    <section aria-label="Dictionary, longest first">
      <h4>Dictionary (longest first)</h4>
      <ul className="lw-list">
        {(step.ordered.length ? step.ordered : run.input.dictionary).map((word, index) => (
          <li key={index} className={[index === step.candidate ? 'lw-item--current' : '', index < step.candidate ? 'lw-item--done' : ''].join(' ')}>
            {word}
          </li>
        ))}
      </ul>
    </section>
    <div className="lw-result" role="status">
      <span>Answer</span>
      <strong>{step.result === null ? '...' : step.result === '' ? '""' : step.result}</strong>
    </div>
    <style>{`
      .lw-scene{display:flex;flex-direction:column;gap:12px}
      .lw-scene h4{margin:0 0 6px;font-size:12px}
      .lw-letters{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .lw-letter{display:flex;flex-direction:column;align-items:center;min-width:22px;padding:3px 5px;border:1px solid var(--border);border-radius:4px;font:700 14px monospace}
      .lw-letter small{font:500 9px sans-serif;color:var(--text-muted)}
      .lw-letter--seen{background:#e0f2fe;color:#0f172a;}
      .lw-letter--pointer{background:#fbbf24;border-color:#d97706;color:#0f172a;}
      .lw-letter--matched{background:#d1fae5;border-color:#10b981;color:#065f46}
      .lw-empty{font-size:12px;color:var(--text-muted)}
      .lw-list{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;font:600 12px monospace}
      .lw-list li{padding:4px 8px;border:1px solid var(--border);border-radius:4px}
      .lw-item--current{background:#ede9fe;border-color:#8b5cf6;color:#0f172a;}
      .lw-item--done{opacity:.45}
      .lw-result{display:flex;justify-content:space-between;align-items:center;padding:10px;border:2px solid #8b5cf6;border-radius:6px;font-size:12px}
      .lw-result strong{font:700 18px monospace}
    `}</style>
  </div>
}
