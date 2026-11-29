// Unique scene for Problem 346: the stream as a strip with the live window bracketed,
// evicted values greyed out, and the running sum shown beside the queue.
export default function MovingAverageScene({ run, step }) {
  const start = step.callIndex >= 0 ? step.callIndex + 1 - step.window.length : -1
  const end = step.callIndex
  return <div className="ma-scene">
    <section aria-label="Stream">
      <h4>Stream (call order)</h4>
      <div className="ma-strip">
        {run.input.stream.map((value, index) => {
          const inWindow = index >= start && index <= end && start >= 0
          const evicted = index <= end && !inWindow
          const current = index === end
          return <div key={index} className={`ma-cell${inWindow ? ' ma-cell--in' : ''}${evicted ? ' ma-cell--out' : ''}${current ? ' ma-cell--now' : ''}`}>
            <b>{value}</b><small>#{index}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Window queue">
      <h4>Window queue (size {run.input.size}), oldest at left</h4>
      <div className="ma-queue">
        {step.window.length === 0 ? <span className="ma-empty">empty</span>
          : step.window.map((value, index) => <span key={`${index}-${value}`} className={`ma-slot${index === 0 ? ' ma-slot--front' : ''}`}>{value}</span>)}
      </div>
      <p className="ma-sum">running sum = <strong>{step.total}</strong>{step.average !== null && <> · average = <strong>{Number(step.average.toFixed(5))}</strong></>}</p>
      {step.removed !== null && <p className="ma-evict">evicted {step.removed} from the front</p>}
    </section>
    <section aria-label="Averages returned">
      <h4>Averages returned ({step.results.length} of {run.result.length})</h4>
      <div className="ma-results">
        {step.results.length === 0 ? <span className="ma-empty">no calls yet</span>
          : step.results.map((avg, index) => <span key={index} className={`ma-result${index === step.results.length - 1 ? ' ma-result--new' : ''}`}>{Number(avg.toFixed(3))}</span>)}
      </div>
    </section>
    <style>{`
      .ma-scene{display:flex;flex-direction:column;gap:12px;padding:12px}
      .ma-scene h4{margin:0 0 6px;font-size:12px}
      .ma-strip,.ma-queue,.ma-results{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;align-items:flex-end}
      .ma-cell{display:flex;flex-direction:column;align-items:center;padding:6px 8px;border:1px solid var(--border,#d1d5db);border-radius:6px;min-width:38px;background:var(--surface,#f9fafb)}
      .ma-cell small{font-size:10px;color:var(--text-muted,#6b7280)}
      .ma-cell--in{background:#cffafe;border-color:#06b6d4;color:#155e75}
      .ma-cell--out{opacity:.45;text-decoration:line-through}
      .ma-cell--now{outline:3px solid #f59e0b}
      .ma-slot{padding:6px 10px;border-radius:4px;border:1px solid #06b6d4;background:#cffafe;color:#155e75;font-weight:700}
      .ma-slot--front{border-width:3px;border-color:#0e7490}
      .ma-result{padding:4px 8px;border-radius:4px;border:1px solid #86efac;background:#f0fdf4;color:#15803d;font-weight:700}
      .ma-result--new{border-width:2px;border-color:#22c55e;background:#bbf7d0;color:#0f172a;}
      .ma-sum{margin:6px 0;font-size:13px}
      .ma-evict{margin:0;font-size:12px;color:#b45309}
      .ma-empty{color:var(--text-muted,#6b7280);font-size:12px}
    `}</style>
  </div>
}
