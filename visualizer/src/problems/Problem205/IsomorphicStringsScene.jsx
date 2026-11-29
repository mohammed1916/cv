// Unique scene for Problem 205: the two strings aligned by position, with the current pair highlighted,
// and the two mapping tables (s to t, and t to s) that must stay one-to-one. It reads only the frame it is given.
export default function IsomorphicStringsScene({ run, step }) {
  const conflict = step.phase === 'conflict'
  const mapTable = (title, entries, label) => <section aria-label={title}>
    <h4>{title}</h4>
    <div className="iso-map">
      {entries.length === 0 ? <span className="iso-empty">empty</span>
        : entries.map(entry => <span key={entry.from} className="iso-pair">{entry.from} {label} {entry.to}</span>)}
    </div>
  </section>

  return <div className="iso-scene">
    <section aria-label="Aligned strings">
      <h4>Positions</h4>
      <div className="iso-rows">
        {[['s', run.input.s], ['t', run.input.t]].map(([name, text]) => <div key={name} className="iso-row">
          <span className="iso-name">{name}</span>
          {[...text].map((char, index) => {
            const current = index === step.k
            return <span key={index} className={`iso-char${current ? ' iso-char--current' : ''}${current && conflict ? ' iso-char--conflict' : ''}`}>
              {char === ' ' ? '␠' : char}
              <small>{index}</small>
            </span>
          })}
        </div>)}
      </div>
      {step.a !== null && <p className="iso-now">Pair at {step.k}: <b>{step.a}</b> ↔ <b>{step.b}</b>{step.expected !== null ? <> (earlier mapping: <b>{step.expected}</b>)</> : null}</p>}
    </section>
    <div className="iso-maps">
      {mapTable('Map s → t', step.sToT, '→')}
      {mapTable('Map t → s', step.tToS, '←')}
    </div>
    {step.phase === 'done' && <p className={`iso-result${step.result ? ' iso-result--yes' : ' iso-result--no'}`} role="status">
      {step.result ? 'Isomorphic' : 'Not isomorphic'}
    </p>}
    <style>{`
      .iso-scene{display:flex;flex-direction:column;gap:12px}
      .iso-scene h4{margin:0 0 6px;font-size:12px}
      .iso-rows{display:flex;flex-direction:column;gap:6px;overflow-x:auto;padding:8px;border-radius:6px;background:var(--surface)}
      .iso-row{display:flex;align-items:center;gap:4px}
      .iso-name{width:16px;font-weight:700;font-size:12px}
      .iso-char{display:flex;flex-direction:column;align-items:center;min-width:22px;padding:3px 4px;border-radius:4px;border:1px solid var(--border);font-family:monospace;font-size:13px}
      .iso-char small{font-size:9px;color:var(--text-muted)}
      .iso-char--current{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .iso-char--conflict{background:#fee2e2;border-color:#dc2626;color:#7f1d1d}
      .iso-now{margin:6px 0 0;font-size:12px}
      .iso-maps{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px}
      .iso-map{display:flex;flex-wrap:wrap;gap:4px;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .iso-pair{padding:3px 7px;border-radius:4px;border:1px solid #0ea5e9;background:#e0f2fe;color:#0c4a6e;font-family:monospace;font-size:12px}
      .iso-empty{font-size:12px;color:var(--text-muted)}
      .iso-result{margin:0;padding:8px;border-radius:6px;font-weight:700;font-size:13px}
      .iso-result--yes{background:#dcfce7;color:#14532d}
      .iso-result--no{background:#fee2e2;color:#7f1d1d}
    `}</style>
  </div>
}
