// Unique scene for Problem 746: the cost row and the dp row, with the current step i,
// the two candidate climbs and the value stored for dp[i]. It reads only the frame it is given.
export default function MinCostClimbingStairsScene({ run, step }) {
  const cost = run.input
  const n = cost.length
  const usedCost = index => step.i !== null && (index === step.i - 1 || index === step.i - 2)
  return <div className="mcs-scene">
    <section aria-label="Cost of leaving each step">
      <h4>Cost of leaving each step</h4>
      <div className="mcs-row">
        {cost.map((value, index) => <div key={index} className={`mcs-cell mcs-cost${usedCost(index) ? ' mcs-cost--used' : ''}`}>
          <small>cost[{index}]</small><b>{value}</b>
        </div>)}
      </div>
    </section>
    <section aria-label="dp table">
      <h4>dp: least cost to reach each step (n + 1 entries)</h4>
      <div className="mcs-row">
        {step.dp.map((value, index) => <div key={index}
          className={`mcs-cell${index === step.i ? ' mcs-cell--current' : ''}${value === null ? ' mcs-cell--empty' : ' mcs-cell--set'}`}>
          <small>dp[{index}]</small><b>{value === null ? '?' : value}</b>
        </div>)}
      </div>
    </section>
    <section aria-label="Candidates for the current step">
      <h4>{step.i === null ? 'Candidates' : `Candidates for dp[${step.i}]`}</h4>
      <div className="mcs-candidates">
        <div className={step.one !== null ? 'mcs-candidate mcs-candidate--on' : 'mcs-candidate'}>
          from step {step.i === null ? 'i−1' : step.i - 1}: {step.one === null ? '—' : step.one}
        </div>
        <div className={step.two !== null ? 'mcs-candidate mcs-candidate--on' : 'mcs-candidate'}>
          from step {step.i === null ? 'i−2' : step.i - 2}: {step.two === null ? '—' : step.two}
        </div>
      </div>
    </section>
    {step.phase === 'done' && <div className="mcs-result">Answer: dp[{n}] = {run.result}</div>}
    <style>{`
      .mcs-scene{display:flex;flex-direction:column;gap:12px}
      .mcs-scene h4{margin:0 0 6px;font-size:12px}
      .mcs-row{display:flex;flex-wrap:wrap;gap:6px}
      .mcs-cell{min-width:46px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;text-align:center;background:var(--surface)}
      .mcs-cell small{display:block;font-size:10px;color:var(--text-muted)}
      .mcs-cell b{font-size:14px}
      .mcs-cell--empty{opacity:.55;border-style:dashed}
      .mcs-cell--set{background:#dcfce7;border-color:#22c55e;color:#0f172a;}
      .mcs-cell--current{background:#dbeafe;border:2px solid #0ea5e9;color:#0f172a;}
      .mcs-cost--used{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .mcs-candidates{display:flex;flex-direction:column;gap:6px;font-size:12px}
      .mcs-candidate{padding:6px 10px;border:1px dashed var(--border);border-radius:6px;color:var(--text-muted)}
      .mcs-candidate--on{border-style:solid;border-color:#0ea5e9;color:var(--text)}
      .mcs-result{padding:8px;border-radius:6px;background:#dbeafe;color:#0c4a6e;font-weight:700;font-size:12px;text-align:center}
    `}</style>
  </div>
}
