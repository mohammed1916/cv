// Unique scene for Problem 198: the street of houses with the current house,
// the two rolling states, and the take/skip formula for the active house.
export default function RobberStreetScene({ run, step }) {
  const current = step.i
  return <div className="rob-scene">
    <section aria-label="Street of houses">
      <h4>Street (house index and value)</h4>
      <div className="rob-street">
        {run.input.map((value, index) => {
          const active = index === current
          const done = index < current
          return <div key={index} className={`rob-house${active ? ' rob-house--active' : ''}${done ? ' rob-house--done' : ''}`}>
            <small>{index}</small>
            <strong>{value}</strong>
            {active && <span className="rob-tag">current</span>}
          </div>
        })}
      </div>
    </section>
    <section aria-label="Rolling state">
      <h4>Rolling state</h4>
      <div className="rob-metrics">
        <div><span>prev2</span><strong>{step.prev2}</strong></div>
        <div><span>prev1</span><strong>{step.prev1}</strong></div>
        <div className={step.phase === 'take' || step.phase === 'best' ? 'rob-formula--live' : ''}>
          <span>take</span><strong>{step.phase === 'init' || step.phase === 'done' ? '–' : step.take}</strong>
        </div>
        <div className={step.phase === 'skip' || step.phase === 'best' ? 'rob-formula--live' : ''}>
          <span>skip</span><strong>{step.phase === 'init' || step.phase === 'done' || step.phase === 'take' ? '–' : step.skip}</strong>
        </div>
      </div>
      <p className="rob-text">{step.phase === 'done' ? `Answer: ${step.prev1}` : 'Each house either joins prev2 (take) or keeps prev1 (skip).'}</p>
    </section>
    <style>{`
      .rob-scene{display:flex;flex-direction:column;gap:12px}
      .rob-scene h4{margin:0 0 6px;font-size:12px}
      .rob-street{display:flex;gap:6px;flex-wrap:wrap}
      .rob-house{position:relative;min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .rob-house small{display:block;color:var(--text-muted);font-size:10px}
      .rob-house strong{font-size:16px}
      .rob-house--done{opacity:.55}
      .rob-house--active{border:2px solid #a855f7;background:#f3e8ff;color:#0f172a;}
      .rob-tag{position:absolute;top:-10px;left:50%;transform:translateX(-50%);font-size:10px;background:#a855f7;color:#fff;border-radius:4px;padding:0 4px}
      .rob-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
      .rob-metrics div{padding:6px;border:1px solid var(--border);border-radius:6px;text-align:center}
      .rob-metrics span{display:block;font-size:11px;color:var(--text-muted)}
      .rob-metrics strong{font-size:16px}
      .rob-formula--live{background:#f3e8ff;border-color:#a855f7;color:#0f172a;}
      .rob-text{margin:0;font-size:12px}
    `}</style>
  </div>
}
