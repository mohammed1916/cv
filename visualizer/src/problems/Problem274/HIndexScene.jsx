// Unique scene for Problem 274: one bar per paper in sorted order, with a rank marker at the height
// the paper must reach. A bar at or above its marker qualifies. The scene reads the frame and the run.
export default function HIndexScene({ run, step }) {
  const sorted = run.sorted
  const scale = Math.max(sorted[0] ?? 0, sorted.length, 1)
  const maxHeight = 150
  const toHeight = value => Math.max(2, Math.round((value / scale) * maxHeight))
  return <div className="hi-scene">
    <p className="hi-facts">Papers: <b>{sorted.length}</b> · h so far: <b>{step.h}</b></p>
    <div className="hi-chart" role="list" aria-label="Sorted citation bars with rank markers">
      {sorted.map((count, index) => {
        const rank = index + 1
        const current = step.index === index
        const qualifies = count >= rank
        return <div key={index} role="listitem"
          className={['hi-col', current ? 'hi-col--current' : '', current && !qualifies ? 'hi-col--stop' : ''].filter(Boolean).join(' ')}>
          <div className="hi-plot" style={{ height: maxHeight }}>
            <div className={`hi-bar ${qualifies ? 'hi-bar--ok' : 'hi-bar--low'}`} style={{ height: toHeight(count) }} title={`${count} citations`} />
            <div className="hi-mark" style={{ bottom: toHeight(rank) }} title={`rank ${rank}`} />
          </div>
          <span className="hi-count">{count}</span>
          <span className="hi-rank">{rank}</span>
        </div>
      })}
    </div>
    <p className="hi-legend">Bars show citation counts from highest to lowest. Dashes mark each rank number. A bar at or above its dash qualifies. Outlined: the paper being checked.</p>
    <style>{`
      .hi-scene{display:flex;flex-direction:column;gap:8px}
      .hi-facts,.hi-legend{margin:0;font-size:12px}
      .hi-chart{display:flex;align-items:flex-end;gap:6px;overflow-x:auto;padding:6px 4px 2px;border-bottom:1px solid var(--border,#cbd5e1)}
      .hi-col{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:28px;padding:2px;border-radius:4px}
      .hi-col--current{outline:2px solid #f59e0b;outline-offset:1px}
      .hi-col--stop{background:#fee2e2;color:#0f172a;}
      .hi-plot{position:relative;width:20px;display:flex;align-items:flex-end}
      .hi-bar{width:100%;border-radius:3px 3px 0 0}
      .hi-bar--ok{background:#22c55e}
      .hi-bar--low{background:#94a3b8}
      .hi-mark{position:absolute;left:-4px;right:-4px;height:0;border-top:2px dashed #0f172a}
      .hi-count,.hi-rank{font-size:11px}
      .hi-rank{color:var(--text-muted,#6b7280)}
    `}</style>
  </div>
}
