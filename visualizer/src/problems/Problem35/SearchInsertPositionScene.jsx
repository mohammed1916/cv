// Unique scene for Problem 35: the sorted values, the shrinking window [lo, hi] and the insertion gaps.
// A gap sits before each value and after the last one; the amber gap is lo, the current insertion point.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SearchInsertPositionScene({ run, step }) {
  const { nums, target } = run.input
  const inWindow = index => step.lo !== null && step.hi !== null && index >= step.lo && index <= step.hi
  const gap = index => <span key={`gap-${index}`} aria-label={`insertion slot ${index}`}
    className={`sip-gap${step.lo === index ? ' sip-gap--lo' : ''}`}>{step.lo === index ? 'lo' : ''}</span>
  const items = []
  nums.forEach((value, index) => {
    items.push(gap(index))
    const marks = []
    if (index === step.mid) marks.push('mid')
    if (index === step.lo && index === step.hi) marks.push('lo=hi')
    const classes = ['sip-cell']
    if (inWindow(index)) classes.push('sip-cell--window')
    if (index === step.mid) classes.push('sip-cell--mid')
    if (value === target) classes.push('sip-cell--target')
    items.push(<div key={`cell-${index}`} className={classes.join(' ')} aria-label={`index ${index}, value ${value}`}>
      <span className="sip-value">{value}</span>
      <span className="sip-index">{index}</span>
      <span className="sip-marks">{marks.join(' ')}</span>
    </div>)
  })
  items.push(gap(nums.length))
  const resultText = step.phase === 'found' || step.phase === 'done' ? `Answer index ${run.result}.` : 'Answer not yet fixed.'
  return <div className="sip-scene">
    <p className="sip-summary">Target <strong>{target}</strong>. Window: {step.lo === null ? '-' : `[${step.lo}, ${step.hi}]`}. {resultText}</p>
    <div className="sip-track" role="list" aria-label="Sorted values with insertion slots">{items}</div>
    <style>{`
      .sip-scene{display:flex;flex-direction:column;gap:10px}
      .sip-summary{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
      .sip-track{display:flex;flex-wrap:wrap;align-items:stretch;gap:2px;padding:8px;border-radius:6px;background:var(--surface,#f9fafb)}
      .sip-gap{display:flex;align-items:center;justify-content:center;min-width:8px;width:8px;border-radius:2px;font-size:9px;font-weight:700;color:#92400e;overflow:visible;white-space:nowrap}
      .sip-gap--lo{min-width:26px;width:auto;padding:0 3px;background:#fbbf24;color:#451a03}
      .sip-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border,#d1d5db);border-radius:4px;background:#fff;color:#111827;font-size:12px}
      .sip-cell--window{background:#eff6ff;border-color:#93c5fd;color:#0f172a;}
      .sip-cell--mid{border:2px solid #2563eb}
      .sip-cell--target{font-weight:700;background:#dcfce7;color:#0f172a;}
      .sip-value{font-weight:600}
      .sip-index{color:#6b7280;font-size:10px}
      .sip-marks{min-height:14px;font-size:10px;font-weight:700;color:#b45309}
    `}</style>
  </div>
}
