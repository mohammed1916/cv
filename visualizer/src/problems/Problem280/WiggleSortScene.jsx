// Unique scene for Problem 280: bar heights show the values, and the compared pair is
// outlined with its required relation written out, so the swap is visible without colour alone.
export default function WiggleSortScene({ run, step }) {
  const max = Math.max(1, ...step.nums)
  const pair = step.index == null ? [] : [step.index - 1, step.index]
  const verdict = step.phase === 'swap' ? 'Swapped: the pair now follows its rule.'
    : step.broken === true ? 'Broken: this pair needs a swap.'
    : step.broken === false ? 'Fine: this pair is left unchanged.'
    : step.index == null ? 'Even positions are local minima of their pairs; odd positions are local maxima.' : ''
  return <div className="ws-scene">
    <p className="ws-rule">
      {step.index == null ? 'Pattern: nums[0] ≤ nums[1] ≥ nums[2] ≤ nums[3] …'
        : `Index ${step.index} (${step.wantLarger ? 'odd: needs ≥ its left neighbour' : 'even: needs ≤ its left neighbour'})`}
    </p>
    <div className="ws-bars" role="list" aria-label="Array values">
      {step.nums.map((value, index) => {
        const inPair = pair.includes(index)
        const classes = ['ws-bar', inPair ? 'ws-bar--pair' : '', inPair && step.broken === true ? 'ws-bar--broken' : '', step.phase === 'swap' && inPair ? 'ws-bar--swapped' : ''].join(' ').trim()
        return <div role="listitem" key={index} className={classes} style={{ height: `${12 + (value / max) * 110}px` }}>
          <span className="ws-value">{value}</span>
          <small className="ws-index">{index}</small>
        </div>
      })}
    </div>
    <p className="ws-verdict">{verdict}</p>
    <style>{`
      .ws-scene{display:flex;flex-direction:column;gap:10px}
      .ws-rule{margin:0;font-size:13px;font-weight:600}
      .ws-bars{display:flex;align-items:flex-end;gap:6px;min-height:140px;padding:8px;border:1px solid var(--border);border-radius:6px;overflow-x:auto}
      .ws-bar{flex:0 0 38px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;border-radius:4px 4px 0 0;background:#e0e7ff;border:1px solid #6366f1;transition:height .25s ease;color:#0f172a;}
      .ws-bar--pair{background:#c7d2fe;border:2px solid #4338ca;color:#0f172a;}
      .ws-bar--broken{background:#fecaca;border-color:#b91c1c;color:#0f172a;}
      .ws-bar--swapped{background:#bbf7d0;border-color:#15803d;color:#0f172a;}
      .ws-value{font-size:12px;font-weight:700;padding-top:4px}
      .ws-index{font-size:10px;color:var(--text-muted);padding-bottom:3px}
      .ws-verdict{margin:0;font-size:12px;color:var(--text-muted);min-height:18px}
    `}</style>
  </div>
}
