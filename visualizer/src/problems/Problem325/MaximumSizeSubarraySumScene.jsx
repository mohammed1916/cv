// Unique scene for Problem 325: numbers with running prefix sums, the first-seen prefix map
// and the best span found so far. It reads only the frame it is given.
export default function MaximumSizeSubarraySumScene({ run, step }) {
  const { nums, k } = run.input
  const processed = step.i ?? -1
  const span = step.bestSpan
  const firstSeen = new Map(step.first)
  const prefixAt = index => nums.slice(0, index + 1).reduce((sum, value) => sum + value, 0)
  const looking = step.needed !== null && step.needed !== undefined

  return <div className="mss-scene">
    <p className="mss-target">Target k = <b>{k}</b> · best length so far <b>{step.best}</b></p>
    <section aria-label="Numbers and prefix sums">
      <h4>Numbers and running prefix sums</h4>
      <div className="mss-row">
        {nums.map((value, index) => {
          const current = step.i === index
          const inBest = span && index >= span.start && index <= span.end
          return <div key={index} className={`mss-cell${current ? ' mss-cell--current' : ''}${inBest ? ' mss-cell--best' : ''}`}>
            <span className="mss-index">{index}</span>
            <strong>{value}</strong>
            <span className="mss-prefix">{index <= processed ? `Σ ${prefixAt(index)}` : '…'}</span>
          </div>
        })}
      </div>
    </section>
    <section aria-label="First-seen prefix sums">
      <h4>First index of each prefix sum</h4>
      <div className="mss-map">
        {[...firstSeen.entries()].map(([sum, index]) => <span key={sum}
          className={`mss-chip${looking && step.needed === sum ? ' mss-chip--needed' : ''}${looking && step.matchIndex === index && step.needed === sum ? ' mss-chip--match' : ''}`}>
          <b>{sum}</b> → {index}
        </span>)}
      </div>
      {looking
        ? <p className="mss-note">Looking for prefix <b>{step.needed}</b> (= prefix − k){step.matchIndex === null ? ': not seen yet.' : `: first seen at ${step.matchIndex}.`}</p>
        : null}
    </section>
    <style>{`
      .mss-scene{display:flex;flex-direction:column;gap:12px}
      .mss-scene h4{margin:0 0 6px;font-size:12px}
      .mss-target{margin:0;font-size:13px}
      .mss-row{display:flex;gap:6px;flex-wrap:wrap}
      .mss-cell{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .mss-cell--current{border:2px solid #0ea5e9;background:#dbeafe;color:#0f172a;}
      .mss-cell--best{background:#dcfce7;color:#0f172a;}
      .mss-index{font-size:11px;color:var(--text-muted)}
      .mss-prefix{font-size:11px;color:#7c3aed}
      .mss-map{display:flex;gap:6px;flex-wrap:wrap;min-height:30px}
      .mss-chip{padding:3px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .mss-chip--needed{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .mss-chip--match{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .mss-note{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
