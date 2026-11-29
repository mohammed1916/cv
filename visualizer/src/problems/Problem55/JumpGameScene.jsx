// Unique scene for Problem 55: a row of jump cells, the reachable zone, the current index
// and the farthest reach. It reads only the frame it is given.
export default function JumpGameScene({ run, step }) {
  const nums = run.input
  const { maxReach } = step
  const current = step.i
  const stuck = step.result === false
  const success = step.result === true
  return <div className="jg-scene">
    <div className="jg-status-row">
      <span className="jg-label">maxReach</span>
      <span className="jg-value">{maxReach}</span>
      {stuck && <span className="jg-badge jg-badge--stuck">Stuck: cannot reach the end</span>}
      {success && <span className="jg-badge jg-badge--ok">Reachable: last index can be reached</span>}
    </div>
    <div className="jg-row" role="list" aria-label="Jump lengths">
      {nums.map((value, index) => {
        const reachable = index <= maxReach
        const isCurrent = index === current
        const beyond = index > maxReach && index <= current
        const classes = ['jg-cell', reachable && 'jg-cell--reachable', isCurrent && 'jg-cell--current', beyond && 'jg-cell--beyond', stuck && isCurrent && 'jg-cell--stuck', success && 'jg-cell--ok'].filter(Boolean).join(' ')
        return <div key={index} className="jg-slot" role="listitem">
          {isCurrent && value > 0 && step.candidate !== null && <span className="jg-arc" style={{ width: `${Math.min(value, 6) * 28}px` }} aria-hidden="true" />}
          <div className={classes}><strong>{value}</strong></div>
          <span className="jg-index">{index}</span>
          {isCurrent && <span className="jg-tag">i</span>}
          {index === maxReach && !isCurrent && <span className="jg-tag jg-tag--reach">max</span>}
        </div>
      })}
    </div>
    <p className="jg-legend">
      <span className="jg-swatch jg-swatch--reachable" /> reachable (index ≤ maxReach) <span className="jg-swatch jg-swatch--current" /> current index i
    </p>
    {step.candidate !== null && step.candidate !== undefined && <p className="jg-note">From index {current}, a jump of {nums[current]} reaches index {step.candidate}.</p>}
    <style>{`
      .jg-scene{display:flex;flex-direction:column;gap:12px}
      .jg-status-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px}
      .jg-label{color:var(--text-muted)}
      .jg-value{font-family:monospace;font-weight:700}
      .jg-badge{padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px}
      .jg-badge--stuck{background:#fee2e2;color:#991b1b}
      .jg-badge--ok{background:#dcfce7;color:#166534}
      .jg-row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;padding:18px 4px 4px}
      .jg-slot{position:relative;display:flex;flex-direction:column;align-items:center;min-width:42px}
      .jg-arc{position:absolute;top:-14px;left:50%;height:12px;border:2px solid #0ea5e9;border-bottom:none;border-radius:12px 12px 0 0;transform:translateX(-50%)}
      .jg-cell{width:40px;height:40px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:6px;background:var(--surface);transition:transform .2s}
      .jg-cell strong{font-family:monospace}
      .jg-cell--reachable{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .jg-cell--beyond{background:#f3f4f6;border-style:dashed;color:#0f172a;}
      .jg-cell--current{transform:translateY(-8px) scale(1.1);background:#fde68a;border-color:#b45309;font-weight:700;color:#0f172a;}
      .jg-cell--stuck{background:#fecaca;border-color:#dc2626;color:#0f172a;}
      .jg-cell--ok{background:#bbf7d0;border-color:#16a34a;color:#0f172a;}
      .jg-index{font-size:11px;color:var(--text-muted);margin-top:3px}
      .jg-tag{position:absolute;bottom:-18px;font-size:11px;font-weight:700;color:#b45309}
      .jg-tag--reach{top:-18px;bottom:auto;color:#0369a1}
      .jg-legend{font-size:12px;color:var(--text-muted);display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:0}
      .jg-swatch{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--border)}
      .jg-swatch--reachable{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .jg-swatch--current{background:#fde68a;border-color:#b45309;color:#0f172a;}
      .jg-note{margin:0;font-size:13px}
    `}</style>
  </div>
}
