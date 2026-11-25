// Unique scene for Problem 391: the tiles on their grid, the bounding box, the running area total
// and the corner set. Corner snapshots exist only up to the visual limit; larger inputs show area only.
// It reads only the frame it is given, so seeking backward needs no history.
import { VISUAL_LIMIT } from './algorithm'

const PALETTE = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899']
const SIZE = 320
const PAD = 16

export default function RectangleCoverScene({ run, step }) {
  const rects = run.input
  const box = step.box ?? (rects.length ? {
    minX: Math.min(...rects.map(r => r[0])), minY: Math.min(...rects.map(r => r[1])),
    maxX: Math.max(...rects.map(r => r[2])), maxY: Math.max(...rects.map(r => r[3])),
  } : { minX: 0, minY: 0, maxX: 1, maxY: 1 })
  const span = Math.max(box.maxX - box.minX, box.maxY - box.minY) || 1
  const scale = (SIZE - 2 * PAD) / span
  const sx = x => PAD + (x - box.minX) * scale
  const sy = y => SIZE - PAD - (y - box.minY) * scale  // y grows upward
  const verdict = step.result === true ? 'Covered exactly' : step.result === false ? 'Not a perfect cover' : 'Checking'
  return <div className="rc-scene">
    <section aria-label="Tiles">
      <h4>Tiles on the bounding box</h4>
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Rectangles drawn on the grid">
        <rect x={PAD} y={PAD} width={SIZE - 2 * PAD} height={SIZE - 2 * PAD} fill="none" stroke="var(--text-muted)" strokeDasharray="4 3" />
        {rects.map((rect, index) => {
          const [x1, y1, x2, y2] = rect
          const current = step.index === index
          return <rect key={index} x={sx(x1)} y={sy(y2)} width={(x2 - x1) * scale} height={(y2 - y1) * scale}
            fill={PALETTE[index % PALETTE.length]} fillOpacity={current ? 0.85 : 0.35}
            stroke={current ? '#111827' : PALETTE[index % PALETTE.length]} strokeWidth={current ? 2.5 : 1} />
        })}
        {step.corners && step.corners.map(([x, y]) => <circle key={`${x},${y}`} cx={sx(x)} cy={sy(y)} r={3.5} fill="#111827" />)}
        {step.corner && <circle cx={sx(step.corner[0])} cy={sy(step.corner[1])} r={6} fill="none" stroke="#f59e0b" strokeWidth={2.5} />}
      </svg>
      <p className="rc-note">Each tile is drawn in a colour. The highlighted tile is the one being processed.</p>
    </section>
    <section aria-label="Totals">
      <h4>Area and verdict</h4>
      <div className="rc-stats">
        <span>tile area sum <b>{step.areaSum}</b></span>
        <span>box area <b>{step.expected ?? '-'}</b></span>
        <span className="rc-verdict">{verdict}</span>
      </div>
    </section>
    <section aria-label="Corner set">
      <h4>Corner set {step.corners ? `(${step.corners.length})` : ''}</h4>
      {step.corners ? <div className="rc-corners">
        {step.corners.length === 0 ? <span className="rc-empty">empty</span>
          : step.corners.map(([x, y]) => <span key={`${x},${y}`} className="rc-corner">({x}, {y})</span>)}
      </div>
        : <p className="rc-note">Corner sets are drawn only for up to {VISUAL_LIMIT} rectangles. Area totals still apply to any size.</p>}
      {step.corner && <p className="rc-note">Corner ({step.corner[0]}, {step.corner[1]}) was {step.added ? 'added' : 'removed'}: a shared corner appears twice and cancels.</p>}
    </section>
    <style>{`
      .rc-scene{display:flex;flex-direction:column;gap:12px}
      .rc-scene h4{margin:0 0 6px;font-size:12px}
      .rc-scene svg{max-width:100%;height:auto;background:var(--surface2);border-radius:6px;border:1px solid var(--border)}
      .rc-stats{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;padding:8px;border-radius:4px;background:var(--surface)}
      .rc-stats b{font-size:14px}
      .rc-verdict{font-weight:700}
      .rc-corners{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface2)}
      .rc-corner{padding:3px 7px;border-radius:4px;border:1px solid #60a5fa;background:#dbeafe;color:#1e40af;font-size:12px}
      .rc-empty,.rc-note{font-size:12px;color:var(--text-muted);margin:0}
    `}</style>
  </div>
}
