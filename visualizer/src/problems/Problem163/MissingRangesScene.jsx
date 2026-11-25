// Unique scene for Problem 163: a proportional number line from lower to upper. Covered
// numbers are dots, missing ranges are shaded spans, and the prev cursor marks the last covered value.
// Positions are proportional, so very wide ranges still fit on screen.
export default function MissingRangesScene({ run, step }) {
  const { lower, upper, nums } = step
  const span = upper - lower || 1
  const at = value => ((value - lower) / span) * 100
  const spans = step.ranges.map(text => {
    const [low, high = low] = text.split('->').map(Number)
    return { text, left: at(low), width: Math.max(at(high) - at(low), 0.6) }
  })
  const current = step.gap ? {
    left: at(step.gap.low),
    width: Math.max(at(step.gap.high) - at(step.gap.low), 0.6),
    text: step.gap.low === step.gap.high ? String(step.gap.low) : `${step.gap.low}->${step.gap.high}`,
  } : null
  const cursor = step.prev >= lower && step.prev <= upper ? at(step.prev) : null
  return <div className="mr-scene">
    <div className="mr-track" role="img" aria-label={`Number line from ${lower} to ${upper}`}>
      <span className="mr-end mr-end--low">{lower}</span>
      <span className="mr-end mr-end--high">{upper}</span>
      {spans.map(item => <div key={item.text} className="mr-span" style={{ left: `${item.left}%`, width: `${item.width}%` }} />)}
      {current && <div className="mr-span mr-span--current" style={{ left: `${current.left}%`, width: `${current.width}%` }} />}
      {nums.map((value, index) => {
        const isCurrent = step.num === value
        return <div key={index} className={`mr-dot${isCurrent ? ' mr-dot--current' : ''}`} style={{ left: `${at(value)}%` }} title={String(value)}>
          <span>{value}</span>
        </div>
      })}
      {cursor != null && <div className="mr-cursor" style={{ left: `${cursor}%` }}><span>prev {step.prev}</span></div>}
    </div>
    <p className="mr-status" role="status">{step.message}</p>
    <div className="mr-ranges" aria-label="Recorded ranges">
      <strong>Ranges ({step.ranges.length})</strong>
      {step.ranges.length === 0 ? <span className="mr-empty"> none yet</span>
        : step.ranges.map(text => <span key={text} className="mr-range">{text}</span>)}
    </div>
    <p className="mr-note">Visual limit: the number line is proportional, so single missing integers in very wide ranges are drawn as thin spans.</p>
    <style>{`
      .mr-scene{display:flex;flex-direction:column;gap:10px}
      .mr-track{position:relative;height:84px;margin:24px 18px 26px;border-bottom:2px solid var(--border)}
      .mr-end{position:absolute;bottom:-22px;font-size:11px;color:var(--text-muted);transform:translateX(-50%)}
      .mr-end--low{left:0}
      .mr-end--high{right:0;transform:translateX(50%)}
      .mr-span{position:absolute;top:30px;height:24px;background:repeating-linear-gradient(45deg,#fde68a,#fde68a 4px,#fef3c7 4px,#fef3c7 8px);border:1px solid #d97706;border-radius:3px;min-width:3px}
      .mr-span--current{background:#f59e0b;border-color:#92400e}
      .mr-dot{position:absolute;top:58px;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#0ea5e9;border:1px solid #0369a1}
      .mr-dot span{position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:11px;white-space:nowrap}
      .mr-dot--current{background:#22c55e;border-color:#15803d;width:16px;height:16px;margin-left:-8px;top:56px}
      .mr-cursor{position:absolute;top:0;bottom:0;width:0;border-left:2px dashed #7c3aed}
      .mr-cursor span{position:absolute;top:-16px;left:4px;font-size:11px;color:#6d28d9;white-space:nowrap}
      .mr-status{margin:0;font-size:13px}
      .mr-ranges{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:12px}
      .mr-range{padding:4px 8px;border:1px solid #d97706;border-radius:4px;background:#fffbeb;color:#92400e;font-weight:700}
      .mr-empty,.mr-note{color:var(--text-muted);font-size:12px;margin:0}
    `}</style>
  </div>
}
