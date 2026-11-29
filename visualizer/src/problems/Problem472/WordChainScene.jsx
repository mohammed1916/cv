// Unique scene for Problem 472: the word as letter cells with the dp row shown over them,
// the piece being tried, and the words already found. Reads only the frame it is given.
export default function WordChainScene({ run, step }) {
  const words = run.input
  const word = step?.word ?? null
  const dp = step?.dp ?? []
  return <div className="wc-scene">
    <section aria-label="Word list">
      <h4>Listed words</h4>
      <div className="wc-words">
        {words.map((item, index) => {
          const current = step?.index === index
          const accepted = step?.found?.includes(item)
          return <span key={item} className={`wc-word${current ? ' wc-word--current' : ''}${accepted ? ' wc-word--found' : ''}`}>
            {item}{accepted ? ' (concatenated)' : ''}
          </span>
        })}
      </div>
    </section>
    <section aria-label="Prefix table">
      <h4>{word ? `dp over "${word}"` : 'dp table'}</h4>
      {word ? <div className="wc-table">
        <div className="wc-row">
          {[...word].map((letter, index) => <span key={`l-${index}`} className={`wc-cell wc-cell--letter${step.start !== null && index >= step.start && index < step.end ? ' wc-cell--piece' : ''}`}>{letter}</span>)}
        </div>
        <div className="wc-row">
          {dp.slice(1).map((ok, index) => <span key={`d-${index}`} className={`wc-cell${ok ? ' wc-cell--true' : ''}${step.end === index + 1 ? ' wc-cell--now' : ''}`}>{ok ? 'T' : 'F'}<small>{index + 1}</small></span>)}
        </div>
        <p className="wc-note">dp[0] = {dp[0] ? 'T' : 'F'}. Shaded letters are the piece {step.piece ? `"${step.piece}"` : '(none yet)'}. Column numbers are prefix lengths.</p>
      </div> : <p className="wc-note">Start a word to fill its table.</p>}
    </section>
    <section aria-label="Verdict">
      <h4>Verdict</h4>
      <p className="wc-note">{step?.verdict === null || step?.verdict === undefined ? 'Not decided yet.' : step.verdict ? 'Concatenated word.' : 'Not concatenated.'}</p>
    </section>
    <style>{`
      .wc-scene{display:flex;flex-direction:column;gap:12px}
      .wc-scene h4{margin:0 0 6px;font-size:12px}
      .wc-words{display:flex;flex-wrap:wrap;gap:6px}
      .wc-word{padding:4px 8px;border:1px solid #94a3b8;border-radius:4px;font-family:monospace;font-size:12px}
      .wc-word--current{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .wc-word--found{border-color:#22c55e;background:#dcfce7;color:#0f172a;}
      .wc-table{display:flex;flex-direction:column;gap:6px}
      .wc-row{display:flex;flex-wrap:wrap;gap:3px}
      .wc-cell{display:flex;flex-direction:column;align-items:center;min-width:24px;padding:4px;border:1px solid #cbd5e1;border-radius:4px;font-family:monospace;font-size:12px}
      .wc-cell small{font-size:9px;color:var(--text-muted)}
      .wc-cell--letter{font-weight:700;background:var(--surface)}
      .wc-cell--piece{background:#fef08a;border-color:#eab308;color:#0f172a;}
      .wc-cell--true{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .wc-cell--now{border:2px solid #0ea5e9}
      .wc-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
