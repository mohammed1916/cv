// Unique scene for Problem 239: the array with its window, the monotonic deque and the recorded maxima.
// It reads only the frame it is given, so seeking backward needs no history.
export default function SlidingWindowMaxScene({ run, step }) {
  const nums = run.input.nums
  const k = run.input.k
  const hasWindow = step.right >= 0
  const front = step.dq[0] ?? -1
  return <div className="swm-scene">
    <section aria-label="Array and window">
      <h4>Array (window of {k}: indices {step.left} to {step.right})</h4>
      <div className="swm-row">
        {nums.map((value, index) => {
          const inWindow = hasWindow && index >= step.left && index <= step.right && step.right - step.left + 1 === k
          const inDeque = step.dq.includes(index)
          const classes = ['swm-cell',
            inWindow ? 'swm-cell--window' : '',
            index === step.right ? 'swm-cell--right' : '',
            index === front && inWindow ? 'swm-cell--max' : '',
            inDeque && index !== front ? 'swm-cell--deque' : '',
            index === step.popped ? 'swm-cell--removed' : ''].join(' ')
          return <div key={index} className={classes}>
            <span className="swm-val">{value}</span>
            <span className="swm-idx">{index}</span>
          </div>
        })}
      </div>
      <p className="swm-legend">Shaded: window. Blue: indices kept in the deque. Gold: the window maximum. Red: removed in this step.</p>
    </section>
    <section aria-label="Monotonic deque">
      <h4>Deque (front to back, values decrease)</h4>
      <div className="swm-row">
        {step.dq.length === 0 ? <span className="swm-empty">empty</span>
          : step.dq.map((index, position) => <div key={index} className={`swm-deq${position === 0 ? ' swm-deq--front' : ''}`}>
            <span>[{index}]</span><b>{nums[index]}</b>{position === 0 ? <i>front</i> : null}
          </div>)}
      </div>
    </section>
    <section aria-label="Recorded maxima">
      <h4>Maxima ({step.res.length} of {run.result.length})</h4>
      <div className="swm-row">
        {step.res.length === 0 ? <span className="swm-empty">none yet</span>
          : step.res.map((value, index) => <span key={index} className={`swm-res${step.phase === 'record' && index === step.res.length - 1 ? ' swm-res--new' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .swm-scene{display:flex;flex-direction:column;gap:12px}
      .swm-scene h4{margin:0 0 6px;font-size:12px}
      .swm-row{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;align-items:flex-start}
      .swm-cell{display:flex;flex-direction:column;align-items:center;min-width:34px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;background:var(--surface)}
      .swm-cell--window{background:#e0f2fe;border-color:#7dd3fc;color:#0f172a;}
      .swm-cell--deque{outline:2px solid #3b82f6}
      .swm-cell--max{background:#fbbf24;border-color:#b45309;font-weight:700;color:#0f172a;}
      .swm-cell--right{box-shadow:0 0 0 2px #0f766e}
      .swm-cell--removed{background:#fee2e2;border-color:#dc2626;color:#0f172a;}
      .swm-val{font-weight:700}
      .swm-idx{font-size:10px;color:var(--text-muted)}
      .swm-deq{display:flex;flex-direction:column;align-items:center;padding:4px 8px;border:1px solid #3b82f6;border-radius:6px;background:#dbeafe;font-size:12px;color:#0f172a;}
      .swm-deq--front{background:#fbbf24;border-color:#b45309;color:#0f172a;}
      .swm-deq i{font-style:normal;font-size:10px}
      .swm-res{padding:6px 10px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .swm-res--new{border:2px solid #22c55e;background:#86efac;color:#0f172a;}
      .swm-empty{color:var(--text-muted);font-size:12px}
      .swm-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
    `}</style>
  </div>
}
