import { pointCount } from './algorithm'

// Unique scene for Problem 497: the weighted ranges (prefix sums), the draw k on that range,
// the rectangle map with the points drawn so far, and the offset split into column and row.
// Reads only the frame and the run input.
export default function RandomRectanglesScene({ run, step }) {
  const rects = run.input.rects
  const total = step.prefix.length ? step.prefix[step.prefix.length - 1] : 0
  const bounds = rects.reduce((box, [x1, y1, x2, y2]) => ({
    x1: Math.min(box.x1, x1), y1: Math.min(box.y1, y1), x2: Math.max(box.x2, x2), y2: Math.max(box.y2, y2),
  }), { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity })
  const spanX = Math.max(1, bounds.x2 - bounds.x1 + 1)
  const spanY = Math.max(1, bounds.y2 - bounds.y1 + 1)
  const boxStyle = ([x1, y1, x2, y2], index) => ({
    left: `${((x1 - bounds.x1) / spanX) * 100}%`,
    bottom: `${((y1 - bounds.y1) / spanY) * 100}%`,
    width: `${((x2 - x1 + 1) / spanX) * 100}%`,
    height: `${((y2 - y1 + 1) / spanY) * 100}%`,
    className: `rr-rect${step.activeRect === index ? ' rr-rect--active' : ''}`,
  })
  const weightLeft = index => (index === 0 ? 0 : step.prefix[index - 1])
  const dot = point => point && ({
    left: `${((point[0] - bounds.x1 + 0.5) / spanX) * 100}%`,
    bottom: `${((point[1] - bounds.y1 + 0.5) / spanY) * 100}%`,
  })
  const current = dot(step.point)
  return <div className="rr-scene">
    <section aria-label="Weighted ranges">
      <h4>Weighted ranges (prefix sums, total {total})</h4>
      <div className="rr-weights">
        {rects.map((rect, index) => {
          const count = pointCount(rect)
          const built = index < step.prefix.length
          const left = built && total ? (weightLeft(index) / total) * 100 : 0
          return <div key={index} className={`rr-weight${step.activeRect === index ? ' rr-weight--active' : ''}`}
            style={{ left: `${left}%`, width: `${built ? (count / total) * 100 : 0}%` }}>
            {built ? `R${index}: ${count}` : ''}
          </div>
        })}
        {step.k !== null && step.k !== undefined && total ? <div className="rr-marker" style={{ left: `${(step.k / total) * 100}%` }} /> : null}
      </div>
      <div className="rr-caption">{step.k !== null && step.k !== undefined ? `k = ${step.k}` : 'no draw yet'}</div>
    </section>
    <section aria-label="Rectangle map">
      <h4>Rectangles and drawn points</h4>
      <div className="rr-map">
        {rects.map((rect, index) => {
          const { className, ...style } = boxStyle(rect, index)
          return <div key={index} className={className} style={style}><span>R{index}</span></div>
        })}
        {step.points.map((point, index) => <div key={index} className="rr-dot rr-dot--old" style={dot(point)} />)}
        {current ? <div className="rr-dot rr-dot--now" style={current} /> : null}
      </div>
    </section>
    <div className="rr-offset">
      {step.offset !== null && step.offset !== undefined
        ? <span>offset {step.offset} inside R{step.r} (base {step.base}){step.width ? `, width ${step.width}: column ${step.offset % step.width}, row ${Math.floor(step.offset / step.width)}` : ''}</span>
        : <span className="rr-empty">offset not computed yet</span>}
    </div>
    <style>{`
      .rr-scene{display:flex;flex-direction:column;gap:12px}
      .rr-scene h4{margin:0 0 6px;font-size:12px}
      .rr-weights{position:relative;height:30px;background:var(--surface2);border:1px solid var(--border);border-radius:4px;overflow:hidden}
      .rr-weight{position:absolute;top:0;bottom:0;background:#ede9fe;border-right:1px solid #8b5cf6;font-size:10px;font-weight:700;color:#4c1d95;display:flex;align-items:center;justify-content:center;overflow:hidden;white-space:nowrap}
      .rr-weight--active{background:#c4b5fd;color:#0f172a;}
      .rr-marker{position:absolute;top:-4px;bottom:-4px;width:3px;background:#f59e0b}
      .rr-caption{font-size:11px;color:var(--text-muted);margin-top:4px}
      .rr-map{position:relative;width:100%;aspect-ratio:2/1;min-height:140px;background:var(--surface);border:1px solid var(--border);border-radius:6px;overflow:hidden}
      .rr-rect{position:absolute;border:2px solid #8b5cf6;background:rgba(139,92,246,0.12);box-sizing:border-box;font-size:10px;color:#4c1d95}
      .rr-rect span{padding:2px 4px;font-weight:700}
      .rr-rect--active{background:rgba(139,92,246,0.3);border-width:3px}
      .rr-dot{position:absolute;width:9px;height:9px;margin:-4px 0 0 -4px;border-radius:50%;background:#94a3b8}
      .rr-dot--now{background:#f59e0b;width:13px;height:13px;margin:-6px 0 0 -6px;outline:2px solid #92400e}
      .rr-offset{font-size:12px;padding:8px;border-radius:6px;background:#f3e8ff;color:#4c1d95}
      .rr-empty{color:var(--text-muted)}
    `}</style>
  </div>
}
