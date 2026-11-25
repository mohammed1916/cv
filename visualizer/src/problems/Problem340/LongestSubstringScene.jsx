// Unique scene for Problem 340: character strip with left/right markers, window highlight,
// the count map against the limit k, and the best window found so far.
export default function LongestSubstringScene({ run, step }) {
  const { s, k } = run.input
  const overLimit = step.distinct > k && k > 0
  const chars = [...s]
  return <div className="ls-scene">
    <h3 className="ls-message">{step.message}</h3>
    {chars.length === 0 ? <span className="ls-empty">(empty string)</span> : <div className="ls-strip">
      {chars.map((ch, i) => {
        const inWindow = step.right >= 0 && i >= step.left && i <= step.right
        const inBest = step.bestR >= step.bestL && i >= step.bestL && i <= step.bestR
        const isLeft = i === step.left && step.right >= step.left
        const isRight = i === step.right
        const marker = isLeft && isRight ? 'L,R' : isLeft ? 'L' : isRight ? 'R' : ''
        const cls = ['ls-cell', inWindow ? 'ls-cell--window' : '', inBest ? 'ls-cell--best' : ''].join(' ')
        return <div key={i} className="ls-col">
          <div className="ls-marker">{marker}</div>
          <div className={cls}>{ch}</div>
          <div className="ls-index">{i}</div>
        </div>
      })}
    </div>}
    <div className="ls-stats">
      <span>left = <strong>{step.left}</strong></span>
      <span>right = <strong>{step.right}</strong></span>
      <span>window = <strong className="ls-window-text">"{step.window}"</strong></span>
    </div>
    <div className="ls-counts">
      <span className="ls-label">count map: distinct = <strong className={overLimit ? 'ls-over' : ''}>{step.distinct}</strong> / k = {k}{overLimit ? ' (over limit, shrinking)' : ''}</span>
      <div className="ls-chips">
        {step.counts.length === 0 && <span className="ls-empty">empty</span>}
        {step.counts.map(({ ch, count }) => <span key={ch} className={`ls-chip${overLimit ? ' ls-chip--over' : ''}`}>'{ch}' <strong>{count}</strong></span>)}
      </div>
    </div>
    <div className="ls-best">best length = <strong>{step.best}</strong>{step.bestR >= step.bestL && step.bestR >= 0 ? <> — window "{s.slice(step.bestL, step.bestR + 1)}" [{step.bestL}, {step.bestR}]</> : ' — no window yet'}</div>
    <style>{`
      .ls-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .ls-message{margin:0;font-size:15px}
      .ls-strip{display:flex;flex-wrap:wrap;gap:6px}
      .ls-col{display:flex;flex-direction:column;align-items:center;gap:2px}
      .ls-marker{height:16px;font-size:11px;font-weight:700;color:#a36907}
      .ls-cell{width:34px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid var(--border);background:var(--surface2);color:var(--text);font-family:monospace;font-size:18px;font-weight:600}
      .ls-cell--window{border:2px solid #38bdf8;background:#38bdf822}
      .ls-cell--best{border:2px solid #22c55e}
      .ls-index{font-size:10px;color:var(--text-muted)}
      .ls-stats{display:flex;gap:16px;flex-wrap:wrap;font-size:13px}
      .ls-window-text{color:#38bdf8}
      .ls-label{font-size:12px;color:var(--text-muted)}
      .ls-over{color:#ef4444}
      .ls-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}
      .ls-chip{padding:4px 10px;border-radius:6px;border:1px solid var(--border);background:var(--surface2);font-family:monospace;font-size:13px}
      .ls-chip--over{border-color:#ef4444}
      .ls-chip strong{color:#38bdf8}
      .ls-best{padding:10px 14px;border-radius:8px;border:1px solid #22c55e;background:#22c55e18;font-size:13px}
      .ls-best strong{color:#22c55e}
      .ls-empty{color:var(--text-muted);font-style:italic;font-size:12px}
    `}</style>
  </div>
}
