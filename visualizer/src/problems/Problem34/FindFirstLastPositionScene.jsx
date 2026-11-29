// Unique scene for Problem 34: the sorted values with the two binary-search windows.
// The left search narrows [lo, hi) toward the first target; the right search narrows toward the last.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FindFirstLastPositionScene({ run, step }) {
  const { nums, target } = run.input
  const n = nums.length
  const side = step.phase.startsWith('first') ? 'left' : step.phase.startsWith('last') ? 'right' : 'finished'
  const inWindow = index => step.lo !== null && index >= step.lo && index < step.hi
  return <div className="ffl-scene">
    <p className="ffl-summary">
      Target <strong>{target}</strong>.{' '}
      {side === 'finished' ? 'Search finished.' : `${side === 'left' ? 'Left' : 'Right'}-boundary search in progress.`}
    </p>
    {n === 0 ? <p className="ffl-empty">The list is empty, so no position can match.</p> : null}
    <div className="ffl-track" role="list" aria-label="Sorted values">
      {nums.map((value, index) => {
        const marks = []
        if (index === step.mid) marks.push('mid')
        if (index === step.lo) marks.push('lo')
        if (index === step.hi) marks.push('hi')
        const classes = ['ffl-cell']
        if (inWindow(index)) classes.push('ffl-cell--window')
        if (value === target) classes.push('ffl-cell--target')
        if (step.first === index) classes.push('ffl-cell--first')
        if (step.last === index) classes.push('ffl-cell--last')
        return <div key={index} role="listitem" className={classes.join(' ')} aria-label={`index ${index}, value ${value}`}>
          <span className="ffl-value">{value}</span>
          <span className="ffl-index">{index}</span>
          <span className="ffl-marks">{marks.join(' ')}</span>
        </div>
      })}
    </div>
    <p className="ffl-bounds">
      lo = {step.lo ?? '-'}, hi = {step.hi ?? '-'} (hi is exclusive)
      {' · '}first: {step.first ?? 'not yet'}
      {' · '}last: {step.last ?? 'not yet'}
    </p>
    <style>{`
      .ffl-scene{display:flex;flex-direction:column;gap:10px}
      .ffl-summary,.ffl-bounds,.ffl-empty{margin:0;font-size:12px;color:var(--text-muted,#4b5563)}
      .ffl-track{display:flex;flex-wrap:wrap;gap:4px;padding:8px;border-radius:6px;background:var(--surface,#f9fafb)}
      .ffl-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border,#d1d5db);border-radius:4px;background:#fff;color:#111827;font-size:12px}
      .ffl-cell--window{background:#eff6ff;border-color:#93c5fd;color:#0f172a;}
      .ffl-cell--target{font-weight:700}
      .ffl-cell--first{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .ffl-cell--last{border:2px solid #7c3aed;background:#ede9fe;color:#0f172a;}
      .ffl-value{font-weight:600}
      .ffl-index{color:#6b7280;font-size:10px}
      .ffl-marks{min-height:14px;font-size:10px;font-weight:700;color:#b45309}
    `}</style>
  </div>
}
