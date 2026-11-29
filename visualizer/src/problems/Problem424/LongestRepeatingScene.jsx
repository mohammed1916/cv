// Unique scene for Problem 424: the letter strip with its window, and the letter counts.
// It reads only the frame it is given, so seeking backward needs no history.
export default function LongestRepeatingScene({ run, step }) {
  const { s, k } = run.input
  const left = step.l
  const right = step.r
  const inWindow = index => index >= left && index <= right
  const size = right >= left ? right - left + 1 : 0
  const cells = Object.entries(step.counts).filter(([, value]) => value > 0)

  return <div className="lr-scene">
    <section aria-label="Sliding window">
      <h4>Sliding window</h4>
      <div className="lr-strip">
        {[...s].map((letter, index) => {
          const isLeft = index === left
          const isRight = index === right
          const cls = ['lr-cell', inWindow(index) ? 'lr-cell--in' : '', isLeft ? 'lr-cell--left' : '', isRight ? 'lr-cell--right' : ''].join(' ')
          return <div key={index} className={cls}>
            <span className="lr-ptr">{isLeft && isRight ? 'L R' : isLeft ? 'L' : isRight ? 'R' : ''}</span>
            <strong>{letter}</strong>
          </div>
        })}
      </div>
      <div className="lr-info">
        <span>window: <strong>{step.window ? `"${step.window}"` : '—'}</strong></span>
        <span>size: <strong>{size}</strong></span>
        <span>replacements needed: <strong>{size - step.maxCount < 0 ? 0 : size - step.maxCount}</strong> of k = {k}</span>
        <span className="lr-best">best = <strong>{step.res}</strong></span>
      </div>
    </section>
    <section aria-label="Letter counts">
      <h4>Letter counts in window (max = {step.maxCount})</h4>
      <div className="lr-counts">
        {cells.length === 0 ? <span className="lr-empty">no letters counted yet</span>
          : cells.map(([letter, value]) => <div key={letter} className={`lr-count${value === step.maxCount ? ' lr-count--max' : ''}`}>
            <span>{letter}</span><strong>{value}</strong>
          </div>)}
      </div>
    </section>
    <style>{`
      .lr-scene{display:flex;flex-direction:column;gap:12px}
      .lr-scene h4{margin:0 0 6px;font-size:12px}
      .lr-strip{display:flex;flex-wrap:wrap;gap:4px}
      .lr-cell{width:34px;text-align:center;padding:4px 0;border:1px solid var(--border);border-radius:4px;background:var(--surface2)}
      .lr-cell--in{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .lr-cell--left{border-left:3px solid #2563eb}
      .lr-cell--right{border-right:3px solid #ea580c}
      .lr-ptr{display:block;font-size:10px;color:var(--text-muted);min-height:12px}
      .lr-info{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;font-size:12px}
      .lr-best strong{color:#0369a1}
      .lr-counts{display:flex;flex-wrap:wrap;gap:6px;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .lr-count{display:flex;gap:6px;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px}
      .lr-count--max{border:2px solid #16a34a;background:#dcfce7;color:#0f172a;}
      .lr-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
