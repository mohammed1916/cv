// Unique scene for Problem 45: bar heights for each value, the jump range that
// the current jump covers, the farthest index reached, and the current index.
export default function JumpGameIIScene({ run, step }) {
  const nums = run.input
  const maxValue = Math.max(...nums, 1)
  const barMax = 84
  return <div className="jg2-scene">
    <section aria-label="Jump array">
      <h4>Array: bar height = value; shaded = inside the current jump range (0 to curEnd)</h4>
      <div className="jg2-bars">
        {nums.map((value, index) => {
          const isCurrent = step.i === index && step.phase !== 'init' && step.phase !== 'done'
          const inRange = index <= step.curEnd
          const isFarthest = step.farthest === index
          const isEnd = step.curEnd === index
          const cls = ['jg2-col', isCurrent ? 'jg2-col--current' : '', inRange ? 'jg2-col--range' : ''].filter(Boolean).join(' ')
          return <div key={index} className={cls} title={`nums[${index}] = ${value}`}>
            <span className="jg2-tag">{isCurrent ? 'i' : isFarthest ? 'far' : isEnd ? 'end' : ''}</span>
            <div className="jg2-track" style={{ height: barMax }}>
              <div className="jg2-bar" style={{ height: Math.max(3, Math.round((value / maxValue) * barMax)) }} />
            </div>
            <strong className="jg2-value">{value}</strong>
            <span className="jg2-index">{index}</span>
          </div>
        })}
      </div>
    </section>
    <div className="jg2-stats" aria-label="Jump state">
      <div><span>jumps</span><b>{step.jumps}</b></div>
      <div><span>curEnd</span><b>{step.curEnd}</b></div>
      <div><span>farthest</span><b>{step.farthest}</b></div>
      <div><span>last index</span><b>{nums.length - 1}</b></div>
    </div>
    <style>{`
      .jg2-scene{display:flex;flex-direction:column;gap:12px}
      .jg2-scene h4{margin:0 0 6px;font-size:12px;font-weight:600}
      .jg2-bars{display:flex;gap:4px;align-items:flex-end;overflow-x:auto;padding-bottom:4px;max-width:100%}
      .jg2-col{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:30px}
      .jg2-tag{height:14px;font-size:10px;font-weight:700;color:#b45309}
      .jg2-track{display:flex;align-items:flex-end;width:24px;border-radius:4px;background:var(--surface,#f3f4f6);padding:0 2px}
      .jg2-bar{width:100%;border-radius:3px 3px 0 0;background:#94a3b8}
      .jg2-col--range .jg2-bar{background:#7dd3fc;color:#0f172a;}
      .jg2-col--current .jg2-bar{background:#f59e0b}
      .jg2-col--current .jg2-value{color:#b45309}
      .jg2-value{font-size:12px}
      .jg2-index{font-size:10px;color:var(--text-muted)}
      .jg2-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;font-size:12px}
      .jg2-stats div{display:flex;flex-direction:column;gap:2px;padding:6px;border:1px solid var(--border);border-radius:6px}
      .jg2-stats span{color:var(--text-muted);font-size:11px}
      .jg2-stats b{font-family:ui-monospace,monospace}
    `}</style>
  </div>
}
