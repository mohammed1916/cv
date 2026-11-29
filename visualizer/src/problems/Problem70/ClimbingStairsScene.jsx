import StaircaseScene from '../../components/shared/StaircaseScene'

// Unique scene for Problem 70: the staircase, the DP row, and the two rolling variables.
// It reads only the frame it is given, so seeking backward needs no history.
export default function ClimbingStairsScene({ run, step }) {
  const n = run.input
  return <div className="cs-scene">
    <div className="cs-stairs">
      <StaircaseScene n={n} current={step.k} ways={step.known} />
    </div>
    <section aria-label="Ways per step">
      <h4>Ways to reach each step</h4>
      <div className="cs-row">
        {step.known.map((value, stair) => <div key={stair} className={`cs-cell${stair === step.k ? ' cs-cell--current' : ''}${value === null ? ' cs-cell--unknown' : ''}`}>
          <span>{stair}</span>
          <b>{value ?? '?'}</b>
          <em>{stair === step.k ? 'one' : stair === step.k - 1 ? 'two' : ''}</em>
        </div>)}
      </div>
    </section>
    <section aria-label="Rolling variables" className="cs-vars">
      <div><span>one</span><b>{step.one}</b><small>ways to reach the newest step</small></div>
      <div><span>two</span><b>{step.two}</b><small>ways to reach the step before</small></div>
      <div><span>temp</span><b>{step.temp ?? 'empty'}</b><small>saved old one</small></div>
    </section>
    <style>{`
      .cs-scene{display:flex;flex-direction:column;gap:12px}
      .cs-scene h4{margin:0 0 6px;font-size:12px}
      .cs-row{display:flex;gap:6px;flex-wrap:wrap}
      .cs-cell{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px;border:1px solid var(--border);border-radius:6px;font-size:12px}
      .cs-cell span{color:var(--text-muted)}
      .cs-cell b{font-size:14px}
      .cs-cell em{min-height:14px;font-style:normal;font-size:11px;color:#1e40af}
      .cs-cell--current{background:#dbeafe;border-color:#0ea5e9;color:#0f172a;}
      .cs-cell--unknown b{color:var(--text-muted)}
      .cs-vars{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
      .cs-vars div{display:flex;flex-direction:column;padding:8px;border:1px solid var(--border);border-radius:6px}
      .cs-vars span{font-weight:700;font-family:monospace}
      .cs-vars b{font-size:18px}
      .cs-vars small{color:var(--text-muted)}
    `}</style>
  </div>
}
