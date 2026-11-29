// Unique scene for Problem 328: the nodes in their original positions, with the pointers that
// the frame holds (odd, even, saved even head) and the chain as it stands from the head.
// Each frame carries a copy of every next pointer, so seeking backward needs no history.
export default function OddEvenLinkedListScene({ run, step }) {
  const values = run.input
  const next = step.next
  const chain = []
  for (let cursor = values.length ? 0 : -1; cursor !== -1 && chain.length <= values.length; cursor = next[cursor]) {
    chain.push(cursor)
  }
  const markers = index => [
    step.odd === index ? 'odd' : null,
    step.even === index ? 'even' : null,
    step.evenHead === index ? 'even head' : null,
  ].filter(Boolean)

  return <div className="oel-scene">
    <section aria-label="Nodes by original position">
      <h4>Nodes by original position</h4>
      <div className="oel-row">
        {values.map((value, index) => <div key={index} className={`oel-node${index % 2 === 0 ? ' oel-node--odd-pos' : ' oel-node--even-pos'}`}>
          <span className="oel-pos">#{index + 1}{index % 2 === 0 ? ' odd' : ' even'}</span>
          <strong>{value}</strong>
          <span className="oel-marks">{markers(index).map(mark => <b key={mark}>{mark}</b>)}</span>
        </div>)}
      </div>
    </section>
    <section aria-label="Chain from head">
      <h4>Chain from head, following next pointers</h4>
      <div className="oel-chain">
        {chain.length === 0 ? <span className="oel-empty">empty list</span>
          : chain.map((index, position) => <span key={`${index}-${position}`} className="oel-link">
            <span className={`oel-chip${index % 2 === 0 ? ' oel-chip--odd-pos' : ' oel-chip--even-pos'}`}>{values[index]}</span>
            {position < chain.length - 1 && <i>→</i>}
          </span>)}
      </div>
      <p className="oel-note">{step.message}</p>
    </section>
    <style>{`
      .oel-scene{display:flex;flex-direction:column;gap:12px}
      .oel-scene h4{margin:0 0 6px;font-size:12px}
      .oel-row{display:flex;gap:6px;flex-wrap:wrap}
      .oel-node{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .oel-node--odd-pos{border-top:3px solid #0ea5e9}
      .oel-node--even-pos{border-top:3px solid #f59e0b}
      .oel-pos{font-size:10px;color:var(--text-muted)}
      .oel-marks{display:flex;gap:2px;flex-wrap:wrap;justify-content:center;min-height:14px}
      .oel-marks b{font-size:10px;padding:0 3px;border-radius:3px;background:#e5e7eb;color:#111827}
      .oel-chain{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-height:32px}
      .oel-link{display:inline-flex;align-items:center;gap:4px}
      .oel-chip{padding:4px 8px;border-radius:4px;font-weight:700;border:1px solid var(--border)}
      .oel-chip--odd-pos{background:#e0f2fe;color:#0f172a;}
      .oel-chip--even-pos{background:#fef3c7;color:#0f172a;}
      .oel-empty{font-size:12px;color:var(--text-muted)}
      .oel-note{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
