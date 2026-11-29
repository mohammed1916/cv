// Unique scene for Problem 453: each element is a column whose height above the target line is the
// number of relative moves it needs. The total is the sum of those heights.
export default function MinimumMovesScene({ run, step }) {
  const range = Math.max(1, Math.max(...run.input) - Math.min(...run.input))
  const barHeight = diff => `${Math.round((diff / range) * 110)}px`
  return <div className="mm-scene">
    <p className="mm-lead">
      One move raises all but one element by 1, which is the same as lowering the left-out element by 1
      relative to the rest. Each column shows how far that element must come down to the target line.
    </p>
    <div className="mm-columns" role="list" aria-label="Distance above the target for each element">
      {step.nums.map((value, i) => {
        const diff = step.diffs[i]
        const known = step.target !== null
        const isCurrent = i === step.current
        const tone = isCurrent ? 'mm-col--current' : diff !== null ? 'mm-col--added' : ''
        return <div key={i} role="listitem" className={`mm-col ${tone}`}>
          <span className="mm-moves">{known ? `${diff ?? (value - step.target)}` : ''}</span>
          <div className="mm-bar-zone">
            {known && <div className="mm-bar" style={{ height: barHeight(value - step.target) }} />}
          </div>
          <span className="mm-value">{value}</span>
        </div>
      })}
    </div>
    <div className="mm-target" aria-label="Target">
      {step.target === null ? 'Target not chosen yet' : <>Target line = <b>{step.target}</b> (the smallest value)</>}
    </div>
    <div className="mm-total">Total moves so far: <strong>{step.moves}</strong></div>
    <style>{`
      .mm-scene{display:flex;flex-direction:column;gap:12px}
      .mm-lead{margin:0;font-size:12px;color:var(--text-muted);line-height:1.4}
      .mm-columns{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap;min-height:170px;padding:8px;border-radius:6px;background:var(--surface)}
      .mm-col{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:46px;padding:6px 4px;border:1px solid var(--border);border-radius:6px}
      .mm-col--added{border-color:#22c55e;background:#f0fdf4;color:#0f172a;}
      .mm-col--current{border:2px solid #eab308;background:#fef9c3;color:#0f172a;}
      .mm-moves{font-size:11px;font-weight:700;color:#15803d;min-height:14px}
      .mm-bar-zone{display:flex;align-items:flex-end;height:120px;border-bottom:2px dashed #64748b;width:100%;justify-content:center}
      .mm-bar{width:28px;border-radius:3px 3px 0 0;background:#60a5fa}
      .mm-col--added .mm-bar{background:#22c55e}
      .mm-col--current .mm-bar{background:#eab308;color:#0f172a;}
      .mm-value{font-family:monospace;font-size:12px;font-weight:700}
      .mm-target,.mm-total{font-size:12px}
      .mm-total strong{font-size:18px;color:#15803d}
    `}</style>
  </div>
}
