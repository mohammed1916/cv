// Unique scene for Problem 327: the prefix-sum array as it is merge-sorted. The active segment
// is bracketed, the split point is marked, and the left prefix plus the two right-half pointers
// show which right prefixes fall in [lower, upper]. Reads only the frame it is given.
export default function CountofRangeSumScene({ run, step }) {
  const { lower, upper } = run.input
  const s = step.s
  const inSegment = index => step.lo !== null && index >= step.lo && index < step.hi
  const labelFor = index => {
    if (step.i === index) return 'left i'
    if (step.phase === 'count' && step.k === index && step.j === index) return 'k = j'
    if (step.phase === 'count' && step.k === index) return 'k'
    if (step.phase === 'count' && step.j === index) return 'j'
    return null
  }

  return <div className="crs-scene">
    <p className="crs-target">Range [{lower}, {upper}] · range sums counted so far <b>{step.count}</b></p>
    <section aria-label="Prefix sums in merge sort">
      <h4>Prefix sums S (the segment being sorted is outlined)</h4>
      <div className="crs-row">
        {s.map((value, index) => {
          const label = labelFor(index)
          const isLeft = inSegment(index) && step.mid !== null && index < step.mid
          const isRight = inSegment(index) && step.mid !== null && index >= step.mid
          return <div key={index} className={`crs-cell${inSegment(index) ? ' crs-cell--segment' : ''}${isLeft ? ' crs-cell--left' : ''}${isRight ? ' crs-cell--right' : ''}${step.i === index ? ' crs-cell--i' : ''}`}>
            <span className="crs-index">S[{index}]</span>
            <strong>{value}</strong>
            <span className="crs-label">{label ?? ''}</span>
          </div>
        })}
      </div>
      <p className="crs-note">{step.phase === 'count' && step.i !== null
        ? `Right prefixes in S[k:j] = S[${step.k}:${step.j}] are within [${lower}, ${upper}] of S[${step.i}] = ${s[step.i]}. Pairs added here: ${step.j - step.k}.`
        : step.message}</p>
    </section>
    <style>{`
      .crs-scene{display:flex;flex-direction:column;gap:12px}
      .crs-scene h4{margin:0 0 6px;font-size:12px}
      .crs-target{margin:0;font-size:13px}
      .crs-row{display:flex;gap:6px;flex-wrap:wrap}
      .crs-cell{display:flex;flex-direction:column;align-items:center;min-width:56px;padding:6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .crs-cell--segment{background:#f5f3ff;color:#0f172a;}
      .crs-cell--left{border-color:#7c3aed}
      .crs-cell--right{border-color:#0ea5e9}
      .crs-cell--i{border:2px solid #7c3aed;background:#ede9fe;color:#0f172a;}
      .crs-index{font-size:11px;color:var(--text-muted)}
      .crs-label{font-size:10px;font-weight:700;color:#b45309;min-height:14px}
      .crs-note{margin:6px 0 0;font-size:12px}
    `}</style>
  </div>
}
