// Staircase view: complete rows are solid, the next row is outlined with the coins it needs.
export default function ArrangingCoinsScene({ run, step }) {
  const rows = Array.from({ length: step.stairs }, (_, index) => index + 1)
  const nextNeed = step.stairs + 1
  const canBuild = step.remaining >= nextNeed
  return <div className="ac-scene">
    <div className="ac-stats" aria-label="Coin counts">
      <span>Coins n: <b>{run.input}</b></span>
      <span>Used: <b>{step.used}</b></span>
      <span>Remaining: <b>{step.remaining}</b></span>
      <span>Complete rows: <b>{step.stairs}</b></span>
    </div>
    <div className="ac-stair" role="img" aria-label={`${step.stairs} complete rows`}>
      {rows.map(row => <div key={row} className="ac-row ac-row--done">
        <span className="ac-label">{row}</span>
        <span className="ac-coins">{Array.from({ length: row }, (_, c) => <i key={c} />)}</span>
      </div>)}
      {step.phase !== 'done' && <div className={`ac-row ac-row--next${canBuild ? ' ac-row--ok' : ' ac-row--short'}`}>
        <span className="ac-label">{nextNeed}</span>
        <span className="ac-coins">{Array.from({ length: Math.min(nextNeed, 40) }, (_, c) => <i key={c} />)}</span>
        <em>{canBuild ? `${nextNeed} needed, ${step.remaining} left: build it` : `${nextNeed} needed, only ${step.remaining} left: stop`}</em>
      </div>}
    </div>
    <p className="ac-note">{step.stairs === 0 && step.phase === 'init' ? 'No rows built yet.' : `Rows built so far: ${step.stairs}.`}</p>
    <style>{`
      .ac-scene{display:flex;flex-direction:column;gap:10px;font-size:12px}
      .ac-stats{display:flex;gap:12px;flex-wrap:wrap}
      .ac-stair{display:flex;flex-direction:column;gap:4px;align-items:flex-start}
      .ac-row{display:flex;align-items:center;gap:6px;padding:3px 6px;border-radius:4px}
      .ac-row--done{background:#dbeafe;color:#0f172a;}
      .ac-row--next{border:2px dashed #94a3b8}
      .ac-row--ok{border-color:#16a34a}
      .ac-row--short{border-color:#dc2626}
      .ac-row em{font-style:normal;color:var(--text-muted);margin-left:6px}
      .ac-label{min-width:24px;font-weight:700}
      .ac-coins{display:inline-flex;gap:3px;flex-wrap:wrap;max-width:100%}
      .ac-coins i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#f59e0b}
      .ac-note{margin:0;color:var(--text-muted)}
    `}</style>
  </div>
}
