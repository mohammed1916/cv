import { motion } from 'framer-motion'

// Unique scene for Problem 335: the drawn path on a grid, the current move, the compared moves,
// and the crossing point when a pattern matches. It reads only the frame it is given.
const W = 420
const H = 340
const PAD = 34

function bounds(points) {
  const xs = points.map(p => p.x)
  const ys = points.map(p => p.y)
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys) }
}

export default function SelfCrossingScene({ run, step }) {
  const { points, distances, moveIndex, refIndices = [], crossing } = step
  const b = bounds(points)
  const rangeX = Math.max(1, b.maxX - b.minX)
  const rangeY = Math.max(1, b.maxY - b.minY)
  const scale = Math.min((W - 2 * PAD) / rangeX, (H - 2 * PAD) / rangeY)
  const offX = (W - rangeX * scale) / 2
  const offY = (H - rangeY * scale) / 2
  const tx = px => offX + (px - b.minX) * scale
  const ty = py => H - (offY + (py - b.minY) * scale)
  const crossed = step.phase === 'crossing' || (step.phase === 'done' && run.result)

  return <div className="sc-scene">
    <svg className="sc-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Path of moves on a grid">
      {points.slice(0, -1).map((a, k) => {
        const other = points[k + 1]
        const current = k === moveIndex
        const compared = refIndices.includes(k)
        return <motion.line key={k} x1={tx(a.x)} y1={ty(a.y)} x2={tx(other.x)} y2={ty(other.y)}
          className={`sc-seg${compared ? ' sc-seg--compared' : ''}${current ? ' sc-seg--current' : ''}${current && crossed ? ' sc-seg--crossing' : ''}`}
          initial={current ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 0.35, ease: 'easeOut' }} />
      })}
      {points.map((p, idx) => <circle key={idx} cx={tx(p.x)} cy={ty(p.y)} r={idx === 0 ? 5 : 3} className={idx === 0 ? 'sc-dot sc-dot--origin' : 'sc-dot'} />)}
      {crossing?.point && <g>
        <circle cx={tx(crossing.point.x)} cy={ty(crossing.point.y)} r={10} className="sc-halo" />
        <circle cx={tx(crossing.point.x)} cy={ty(crossing.point.y)} r={5} className="sc-cross" />
      </g>}
    </svg>
    <div className="sc-distances" aria-label="Move lengths">
      {distances.map((d, index) => <span key={index} className={`sc-chip${index === moveIndex ? ' sc-chip--current' : ''}${refIndices.includes(index) ? ' sc-chip--ref' : ''}`}>
        <b>x[{index}]</b> {d} {['N', 'W', 'S', 'E'][index % 4]}
      </span>)}
    </div>
    <div className="sc-status">{crossed ? 'Crossing found: the path meets an earlier move.' : step.phase === 'done' ? 'No crossing: the path never meets itself.' : 'Checking the newest move against earlier moves.'}</div>
    <style>{`
      .sc-scene{display:flex;flex-direction:column;gap:10px}
      .sc-svg{width:100%;max-height:340px;border:1px solid var(--border);border-radius:6px;background:var(--surface2)}
      .sc-seg{stroke:#94a3b8;stroke-width:2.5;fill:none}
      .sc-seg--compared{stroke:#0ea5e9}
      .sc-seg--current{stroke:#f59e0b;stroke-width:3.5}
      .sc-seg--crossing{stroke:#ef4444}
      .sc-dot{fill:#475569}
      .sc-dot--origin{fill:#0f172a;r:5}
      .sc-halo{fill:rgba(239,68,68,.2)}
      .sc-cross{fill:#ef4444}
      .sc-distances{display:flex;gap:6px;flex-wrap:wrap}
      .sc-chip{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:12px;background:var(--surface)}
      .sc-chip--ref{border-color:#0ea5e9}
      .sc-chip--current{background:#fbbf24;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .sc-status{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
