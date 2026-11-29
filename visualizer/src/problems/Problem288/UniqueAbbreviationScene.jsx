// Unique scene for Problem 288: the abbreviation index as buckets, the current lookup and the answers so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function UniqueAbbreviationScene({ run, step }) {
  const activeAbbr = step.abbr
  return <div className="ua-scene">
    <p className="ua-status" role="status">{step.message}</p>
    <section aria-label="Abbreviation buckets">
      <h4>Index: abbreviation → words</h4>
      {step.buckets.length === 0 ? <span className="ua-empty">empty</span> : <div className="ua-buckets">
        {step.buckets.map(bucket => {
          const current = bucket.abbr === activeAbbr
          return <div key={bucket.abbr} className={`ua-bucket${current ? ' ua-bucket--current' : ''}`}>
            <strong>{bucket.abbr}</strong>
            <span>{bucket.words.map(word => <b key={word} className={step.word === word && step.phase === 'index' ? 'ua-word--new' : ''}>{word}</b>)}</span>
            {current && <small>{bucket.words.length > 1 ? 'shared' : 'one word'}</small>}
          </div>
        })}
      </div>}
    </section>
    <section aria-label="Queries and answers">
      <h4>Queries ({step.answers.length} of {run.input.queries.length} answered)</h4>
      <div className="ua-queries">
        {run.input.queries.map((query, index) => {
          const answered = index < step.answers.length
          const current = step.phase !== 'index' && step.phase !== 'init' && index === step.answers.length && step.word === query
          const verdict = answered ? (step.answers[index] ? 'unique' : 'not unique') : ''
          return <span key={index} className={`ua-query${current ? ' ua-query--current' : ''}${answered ? (step.answers[index] ? ' ua-query--yes' : ' ua-query--no') : ''}`}>
            {query}{verdict && <small>{verdict}</small>}
          </span>
        })}
      </div>
    </section>
    <style>{`
      .ua-scene{display:flex;flex-direction:column;gap:10px}
      .ua-status{margin:0;font-size:13px}
      .ua-scene h4{margin:0 0 6px;font-size:12px}
      .ua-buckets{display:flex;flex-direction:column;gap:6px}
      .ua-bucket{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 8px;border:1px solid var(--border);border-radius:6px;background:var(--surface);font-size:12px}
      .ua-bucket--current{border:2px solid #d97706;background:#fef3c7;color:#0f172a;}
      .ua-bucket strong{min-width:48px;font-family:monospace}
      .ua-bucket span{display:flex;gap:4px;flex-wrap:wrap}
      .ua-bucket b{padding:2px 6px;border-radius:4px;background:#f3f4f6;color:#111827;font-weight:600}
      .ua-word--new{background:#bfdbfe!important;color:#1e3a8a!important}
      .ua-bucket small{color:var(--text-muted)}
      .ua-queries{display:flex;gap:6px;flex-wrap:wrap}
      .ua-query{display:flex;flex-direction:column;align-items:center;min-width:64px;padding:4px 8px;border:1px solid var(--border);border-radius:6px;font-weight:700;font-size:12px;background:var(--surface)}
      .ua-query small{font-weight:600;font-size:10px;color:var(--text-muted)}
      .ua-query--yes{background:#dcfce7;border-color:#16a34a;color:#14532d}
      .ua-query--no{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
      .ua-query--current{outline:3px solid #2563eb;outline-offset:1px}
      .ua-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
