// Unique scene for Problem 245: the word strip with the latest position of each query role.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ShortestWordDistanceIiiScene({ run, step }) {
  const { words, word1, word2 } = run.input
  const same = word1 === word2
  const label = index => {
    if (step.i !== index) return null
    return step.phase === 'skip' ? 'skipped' : 'current'
  }
  return <div className="swd3-scene">
    <section aria-label="Word list">
      <h4>{same ? `Both query words are '${word1}': pair two distinct occurrences` : `'${word1}' (role 1) and '${word2}' (role 2)`}</h4>
      <div className="swd3-strip">
        {words.map((word, index) => {
          const matched = word === word1 || word === word2
          const current = step.i === index
          const pairedWith = step.pair && step.pair.includes(index) && current === false
          return <span key={index} className={`swd3-cell${matched ? ' swd3-cell--query' : ''}${current ? ' swd3-cell--current' : ''}${pairedWith ? ' swd3-cell--paired' : ''}`}>
            <b>{word}</b><small>[{index}]{label(index) ? ` ${label(index)}` : ''}</small>
          </span>
        })}
      </div>
    </section>
    <section aria-label="Latest positions">
      <h4>Latest positions</h4>
      <dl className="swd3-latest">
        <dt>{same ? 'Previous occurrence' : `Latest '${word1}'`}</dt><dd>{step.last1 === -1 ? 'none' : step.last1}</dd>
        <dt>{same ? 'Unused' : `Latest '${word2}'`}</dt><dd>{same ? '-' : step.last2 === -1 ? 'none' : step.last2}</dd>
      </dl>
    </section>
    <p className="swd3-best" role="status">
      Smallest gap so far: {step.best ?? 'none yet'}
      {step.pair ? `, last pair at ${step.pair[0]} and ${step.pair[1]}` : ''}
    </p>
    <style>{`
      .swd3-scene{display:flex;flex-direction:column;gap:12px}
      .swd3-scene h4{margin:0 0 6px;font-size:12px}
      .swd3-strip{display:flex;flex-wrap:wrap;gap:4px}
      .swd3-cell{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .swd3-cell small{color:var(--text-muted)}
      .swd3-cell--query{border-color:#8b5cf6;background:#ede9fe;color:#0f172a;}
      .swd3-cell--current{outline:2px solid #111827}
      .swd3-cell--paired{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .swd3-latest{display:grid;grid-template-columns:max-content 1fr;gap:4px 12px;margin:0;font-size:12px}
      .swd3-latest dt{color:var(--text-muted)}
      .swd3-latest dd{margin:0;font-weight:700}
      .swd3-best{margin:0;font-size:13px;font-weight:700}
    `}</style>
  </div>
}
