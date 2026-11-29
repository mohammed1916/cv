import { reduceDirection } from './algorithm'

const W = 260
const H = 220
const PAD = 28

// Map integer coordinates into the plot box. A flat axis is centred so a vertical or horizontal line still draws.
function plotPoints(points) {
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const rangeX = Math.max(...xs) - minX || 1
  const rangeY = Math.max(...ys) - minY || 1
  return points.map(([x, y]) => [
    PAD + ((x - minX) / rangeX) * (W - 2 * PAD),
    H - PAD - ((y - minY) / rangeY) * (H - 2 * PAD),
  ])
}

// Unique scene for Problem 149: the point plot with the anchor's current direction, and its direction table.
// It reads only the frame it is given, so seeking backward needs no history.
export default function MaxPointsOnALineScene({ run, step }) {
  const points = run.input
  const svg = plotPoints(points)
  const anchor = step.anchor
  const sameLine = new Set()
  if (anchor >= 0 && step.key) {
    points.forEach(([x, y], index) => {
      if (index <= anchor) return
      const [ax, ay] = points[anchor]
      if (reduceDirection(x - ax, y - ay).key === step.key) sameLine.add(index)
    })
  }
  const [ox, oy] = anchor >= 0 ? svg[anchor] : [0, 0]
  const dirOk = anchor >= 0 && step.key && step.other >= 0
  const [ddx, ddy] = dirOk ? [svg[step.other][0] - ox, svg[step.other][1] - oy] : [0, 0]
  const reach = Math.max(W, H) * 3
  return <div className="mpl-scene">
    <section aria-label="Point plot">
      <h4>Point plot</h4>
      <svg width={W} height={H} className="mpl-svg" role="img" aria-label="Points, with the anchor and its current direction">
        <defs><clipPath id="mpl-clip"><rect x={0} y={0} width={W} height={H} /></clipPath></defs>
        {dirOk && <line x1={ox - ddx * reach} y1={oy - ddy * reach} x2={ox + ddx * reach} y2={oy + ddy * reach} className="mpl-line" clipPath="url(#mpl-clip)" />}
        {svg.map(([cx, cy], index) => {
          const cls = index === anchor ? 'anchor' : index === step.other ? 'partner' : sameLine.has(index) ? 'on-line' : ''
          return <g key={index}>
            <circle cx={cx} cy={cy} r={index === anchor ? 9 : cls ? 7 : 5} className={`mpl-dot ${cls}`} />
            <text x={cx + 9} y={cy - 5} className="mpl-label">{index}</text>
          </g>
        })}
      </svg>
      <p className="mpl-legend">Large dot: anchor. Outlined dot: the later point being paired. Filled orange: same direction from the anchor.</p>
    </section>
    <section aria-label="Direction table">
      <h4>Direction counts for anchor {anchor >= 0 ? `pt${anchor}` : '(none yet)'}</h4>
      {step.buckets.length === 0 ? <span className="mpl-empty">no later points counted yet</span>
        : <ul className="mpl-buckets">
          {step.buckets.map(bucket => <li key={bucket.key} className={bucket.key === step.key ? 'is-active' : ''}>
            <span>direction {bucket.key}</span><b>{bucket.count} later point{bucket.count === 1 ? '' : 's'} → line of {bucket.count + 1}</b>
          </li>)}
        </ul>}
    </section>
    <div className="mpl-trackers">
      <span>Anchor: {anchor >= 0 ? `pt${anchor} (${points[anchor].join(', ')})` : '—'}</span>
      <span>Paired with: {step.other >= 0 ? `pt${step.other}` : '—'}</span>
      <span>Best: <b>{step.best}</b></span>
    </div>
    <style>{`
      .mpl-scene{display:flex;flex-direction:column;gap:12px}
      .mpl-scene h4{margin:0 0 6px;font-size:12px}
      .mpl-svg{max-width:100%;height:auto;background:var(--surface);border:1px solid var(--border);border-radius:6px}
      .mpl-line{stroke:#f59e0b;stroke-width:2;stroke-dasharray:6 4}
      .mpl-dot{fill:#94a3b8}
      .mpl-dot.anchor{fill:#ef4444}
      .mpl-dot.partner{fill:#fff;stroke:#0ea5e9;stroke-width:3}
      .mpl-dot.on-line{fill:#f59e0b}
      .mpl-label{font-size:10px;fill:var(--text-muted)}
      .mpl-legend,.mpl-empty{font-size:12px;color:var(--text-muted);margin:4px 0 0}
      .mpl-buckets{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px;font-size:12px}
      .mpl-buckets li{display:flex;justify-content:space-between;gap:8px;padding:4px 8px;border:1px solid var(--border);border-radius:4px}
      .mpl-buckets li.is-active{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .mpl-trackers{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}
    `}</style>
  </div>
}
